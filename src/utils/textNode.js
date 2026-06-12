import { TEXT_NODE_VARIABLE_REGEX } from '../constants/textNode';

export const extractVariables = (text) => {
  const variables = [];
  const seen = new Set();
  const regex = new RegExp(TEXT_NODE_VARIABLE_REGEX.source, TEXT_NODE_VARIABLE_REGEX.flags);
  let match;

  while ((match = regex.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      variables.push(name);
    }
  }

  return variables;
};

export const getHandleTop = (index, total) => {
  if (total <= 1) return '50%';
  return `${((index + 1) / (total + 1)) * 100}%`;
};
