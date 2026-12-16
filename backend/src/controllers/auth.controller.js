import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import Admin from '../models/Admin.js';
import { buildOtpAuthUri, generateBase32Secret, verifyTotpCode } from '../utils/totp.js';
import { isValidEmail } from '../utils/validators.js';

function signToken(admin) {
  if (!env.jwtSecret) {
    throw new Error('JWT_SECRET is not configured on the server.');
  }
  return jwt.sign(
    { sub: admin._id.toString(), email: admin.email, role: admin.role, purpose: 'auth' },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
}

function signTwoFactorTempToken(admin) {
  if (!env.jwtSecret) {
    throw new Error('JWT_SECRET is not configured on the server.');
  }
  return jwt.sign(
    { sub: admin._id.toString(), purpose: '2fa_verify' },
    env.jwtSecret,
    { expiresIn: '5m' }
  );
}

function serializeAdmin(admin) {
  return {
    id: admin._id,
    name: admin.name,
    email: admin.email,
    role: admin.role,
    twoFactorEnabled: Boolean(admin.twoFactorEnabled),
  };
}

export async function login(req, res, next) {
  try {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!isValidEmail(email) || !password) {
      return res.status(400).json({ message: 'Valid email and password are required.' });
    }

    const admin = await Admin.findOne({ email }).select('+passwordHash +twoFactorSecret');
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    if (admin.twoFactorEnabled && admin.twoFactorSecret) {
      const tempToken = signTwoFactorTempToken(admin);
      return res.status(200).json({
        requiresTwoFactor: true,
        tempToken,
      });
    }

    const token = signToken(admin);

    return res.status(200).json({
      token,
      admin: serializeAdmin(admin),
    });
  } catch (error) {
    return next(error);
  }
}

export async function verifyTwoFactorLogin(req, res, next) {
  try {
    const tempToken = typeof req.body?.tempToken === 'string' ? req.body.tempToken.trim() : '';
    const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';

    if (!tempToken || !code) {
      return res.status(400).json({ message: 'Verification token and 6-digit code are required.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(tempToken, env.jwtSecret);
    } catch {
      return res.status(401).json({ message: '2FA session expired. Please sign in again.' });
    }

    if (decoded?.purpose !== '2fa_verify' || !decoded?.sub) {
      return res.status(401).json({ message: 'Invalid 2FA verification token.' });
    }

    const admin = await Admin.findById(decoded.sub).select('+twoFactorSecret');
    if (!admin || !admin.twoFactorEnabled || !admin.twoFactorSecret) {
      return res.status(401).json({ message: '2FA is not enabled for this account.' });
    }

    const isValidCode = verifyTotpCode(admin.twoFactorSecret, code);
    if (!isValidCode) {
      return res.status(401).json({ message: 'Invalid 6-digit authentication code.' });
    }

    const token = signToken(admin);
    return res.status(200).json({
      token,
      admin: serializeAdmin(admin),
    });
  } catch (error) {
    return next(error);
  }
}

export async function getMe(req, res) {
  return res.status(200).json({
    admin: serializeAdmin(req.admin),
  });
}

export async function updateProfile(req, res, next) {
  try {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';

    if (!name || !isValidEmail(email)) {
      return res.status(400).json({ message: 'Valid name and email are required.' });
    }

    const existingWithEmail = await Admin.findOne({ email, _id: { $ne: req.admin._id } });
    if (existingWithEmail) {
      return res.status(409).json({ message: 'That email is already in use by another account.' });
    }

    const admin = await Admin.findById(req.admin._id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }

    admin.name = name;
    admin.email = email;
    await admin.save();

    return res.status(200).json({
      message: 'Profile updated successfully.',
      admin: serializeAdmin(admin),
    });
  } catch (error) {
    return next(error);
  }
}

export async function changePassword(req, res, next) {
  try {
    const currentPassword =
      typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (!currentPassword || newPassword.length < 8) {
      return res.status(400).json({
        message: 'Current password and a new password (min 8 characters) are required.',
      });
    }

    const admin = await Admin.findById(req.admin._id).select('+passwordHash');
    if (!admin) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }

    const isMatch = await admin.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 12);
    await admin.save();

    return res.status(200).json({ message: 'Password updated successfully.' });
  } catch (error) {
    return next(error);
  }
}

export async function setupTwoFactor(req, res, next) {
  try {
    const admin = await Admin.findById(req.admin._id).select('+twoFactorSecret');
    if (!admin) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }

    const secret = generateBase32Secret(20);
    admin.twoFactorSecret = secret;
    await admin.save();

    const otpauthUrl = buildOtpAuthUri({
      secret,
      email: admin.email,
      issuer: 'Eyob Portfolio Admin',
    });

    return res.status(200).json({
      secret,
      otpauthUrl,
    });
  } catch (error) {
    return next(error);
  }
}

export async function enableTwoFactor(req, res, next) {
  try {
    const code = typeof req.body?.code === 'string' ? req.body.code.trim() : '';
    const admin = await Admin.findById(req.admin._id).select('+twoFactorSecret');

    if (!admin || !admin.twoFactorSecret) {
      return res.status(400).json({ message: 'Please initiate 2FA setup first.' });
    }

    if (!verifyTotpCode(admin.twoFactorSecret, code)) {
      return res.status(400).json({ message: 'Invalid 6-digit code. Please check your authenticator app.' });
    }

    admin.twoFactorEnabled = true;
    await admin.save();

    return res.status(200).json({
      message: 'Two-factor authentication enabled.',
      admin: serializeAdmin(admin),
    });
  } catch (error) {
    return next(error);
  }
}

export async function disableTwoFactor(req, res, next) {
  try {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!password) {
      return res.status(400).json({ message: 'Current password is required to disable 2FA.' });
    }

    const admin = await Admin.findById(req.admin._id).select('+passwordHash +twoFactorSecret');
    if (!admin) {
      return res.status(404).json({ message: 'Admin account not found.' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect.' });
    }

    admin.twoFactorEnabled = false;
    admin.twoFactorSecret = null;
    await admin.save();

    return res.status(200).json({
      message: 'Two-factor authentication disabled.',
      admin: serializeAdmin(admin),
    });
  } catch (error) {
    return next(error);
  }
}
