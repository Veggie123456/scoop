import { validateAddress } from '../config/solana.js';

// Validation schemas
export const validationSchemas = {
  wallet: {
    required: true,
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Wallet address is required';
      }
      if (!validateAddress(value)) {
        return 'Invalid wallet address format';
      }
      return true;
    }
  },

  displayName: {
    required: true,
    minLength: 1,
    maxLength: 50,
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Display name is required';
      }
      if (value.length < 1 || value.length > 50) {
        return 'Display name must be between 1 and 50 characters';
      }
      return true;
    }
  },

  bio: {
    required: false,
    maxLength: 500,
    validate: (value) => {
      if (value && value.length > 500) {
        return 'Bio must be less than 500 characters';
      }
      return true;
    }
  },

  tokenName: {
    required: true,
    minLength: 1,
    maxLength: 32,
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Token name is required';
      }
      if (value.length < 1 || value.length > 32) {
        return 'Token name must be between 1 and 32 characters';
      }
      return true;
    }
  },

  tokenSymbol: {
    required: true,
    minLength: 1,
    maxLength: 10,
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Token symbol is required';
      }
      if (value.length < 1 || value.length > 10) {
        return 'Token symbol must be between 1 and 10 characters';
      }
      return true;
    }
  },

  supply: {
    required: true,
    min: 200,
    max: 1000,
    validate: (value) => {
      if (!value || typeof value !== 'number') {
        return 'Supply is required and must be a number';
      }
      if (value < 200 || value > 1000) {
        return 'Supply must be between 200 and 1000';
      }
      return true;
    }
  },

  nftType: {
    required: true,
    enum: ['single_image', 'layer_builder'],
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'NFT type is required';
      }
      if (!['single_image', 'layer_builder'].includes(value)) {
        return 'NFT type must be either single_image or layer_builder';
      }
      return true;
    }
  },

  imageUrl: {
    required: true,
    validate: (value) => {
      if (!value || typeof value !== 'string') {
        return 'Image URL is required';
      }
      try {
        new URL(value);
        return true;
      } catch {
        return 'Invalid image URL format';
      }
    }
  },

  telegramHandle: {
    required: false,
    pattern: /^@?[a-zA-Z0-9_]{5,32}$/,
    validate: (value) => {
      if (!value) return true;
      if (typeof value !== 'string') {
        return 'Telegram handle must be a string';
      }
      if (!/^@?[a-zA-Z0-9_]{5,32}$/.test(value)) {
        return 'Invalid Telegram handle format';
      }
      return true;
    }
  },

  amount: {
    required: true,
    min: 0,
    validate: (value) => {
      if (value === undefined || value === null) {
        return 'Amount is required';
      }
      const num = parseFloat(value);
      if (isNaN(num) || num < 0) {
        return 'Amount must be a positive number';
      }
      return true;
    }
  }
};

// Validation helper functions
export const validateField = (value, schema) => {
  if (schema.required && (value === undefined || value === null || value === '')) {
    return 'This field is required';
  }

  if (value !== undefined && value !== null && value !== '') {
    if (schema.minLength && value.length < schema.minLength) {
      return `Minimum length is ${schema.minLength} characters`;
    }

    if (schema.maxLength && value.length > schema.maxLength) {
      return `Maximum length is ${schema.maxLength} characters`;
    }

    if (schema.min !== undefined && value < schema.min) {
      return `Minimum value is ${schema.min}`;
    }

    if (schema.max !== undefined && value > schema.max) {
      return `Maximum value is ${schema.max}`;
    }

    if (schema.enum && !schema.enum.includes(value)) {
      return `Value must be one of: ${schema.enum.join(', ')}`;
    }

    if (schema.pattern && !schema.pattern.test(value)) {
      return 'Invalid format';
    }

    if (schema.validate && typeof schema.validate === 'function') {
      const result = schema.validate(value);
      if (result !== true) {
        return result;
      }
    }
  }

  return true;
};

export const validateObject = (obj, schema) => {
  const errors = {};
  
  for (const [field, fieldSchema] of Object.entries(schema)) {
    const error = validateField(obj[field], fieldSchema);
    if (error !== true) {
      errors[field] = error;
    }
  }
  
  return Object.keys(errors).length === 0 ? true : errors;
};

// Common validation functions
export const validateWallet = (wallet) => {
  return validateField(wallet, validationSchemas.wallet);
};

export const validateTokenMetadata = (metadata) => {
  const schema = {
    name: validationSchemas.tokenName,
    symbol: validationSchemas.tokenSymbol,
    description: { required: false, maxLength: 500 },
    image: validationSchemas.imageUrl
  };
  
  return validateObject(metadata, schema);
};

export const validateNFTCollection = (collection) => {
  const schema = {
    nftType: validationSchemas.nftType,
    collectionMetadata: {
      name: validationSchemas.tokenName,
      symbol: validationSchemas.tokenSymbol,
      description: { required: false, maxLength: 500 },
      image: validationSchemas.imageUrl
    }
  };
  
  return validateObject(collection, schema);
};

export const validateProfile = (profile) => {
  const schema = {
    wallet: validationSchemas.wallet,
    displayName: validationSchemas.displayName,
    bio: validationSchemas.bio,
    telegramHandle: validationSchemas.telegramHandle
  };
  
  return validateObject(profile, schema);
};

export default {
  validationSchemas,
  validateField,
  validateObject,
  validateWallet,
  validateTokenMetadata,
  validateNFTCollection,
  validateProfile
};







