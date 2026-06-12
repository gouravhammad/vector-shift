export const TEXT_NODE_VARIABLE_REGEX =
  /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TEXT_NODE_DEFAULTS = {
  text: '{{input}}',
  placeholder: 'Use {{variable}} for inputs',
  minWidth: 200,
  minHeight: 120,
  minTextareaHeight: 60,
  widthPadding: 48,
  heightPadding: 80,
  maxWidth: 400,
};
