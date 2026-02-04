import TextField from './TextField';
import RichTextField from './RichTextField';
import SelectField from './SelectField';
import DateField from './DateField';
import NumberField from './NumberField';
import TagsField from './TagsField';
import CheckboxField from './CheckboxField';

// Field type to component mapping
const fieldComponents = {
  text: TextField,
  richtext: RichTextField,
  select: SelectField,
  multiselect: SelectField, // Can be enhanced later
  date: DateField,
  datetime: DateField, // Can be enhanced later
  number: NumberField,
  tags: TagsField,
  checkbox: CheckboxField,
  boolean: CheckboxField,
  user: TextField, // Can be enhanced with user picker later
  url: TextField,
  email: TextField,
  file: TextField, // Placeholder - files handled separately
};

/**
 * Get the appropriate field component for an attribute type
 */
export function getFieldComponent(attributeType) {
  return fieldComponents[attributeType] || TextField;
}

/**
 * Render a dynamic form field based on attribute definition
 */
export function DynamicField({ attribute, value, onChange, error }) {
  const FieldComponent = getFieldComponent(attribute.type);
  return (
    <FieldComponent
      attribute={attribute}
      value={value}
      onChange={onChange}
      error={error}
    />
  );
}

// Export all field components
export {
  TextField,
  RichTextField,
  SelectField,
  DateField,
  NumberField,
  TagsField,
  CheckboxField,
};

// Supported field types for the type editor
export const supportedFieldTypes = [
  { id: 'text', name: 'Text', description: 'Single line text input' },
  { id: 'richtext', name: 'Rich Text', description: 'Multi-line text with formatting' },
  { id: 'number', name: 'Number', description: 'Numeric value' },
  { id: 'date', name: 'Date', description: 'Date picker' },
  { id: 'select', name: 'Select', description: 'Single choice from options' },
  { id: 'tags', name: 'Tags', description: 'Multiple free-form tags' },
  { id: 'checkbox', name: 'Checkbox', description: 'Yes/No toggle' },
  { id: 'user', name: 'User', description: 'Team member reference' },
  { id: 'url', name: 'URL', description: 'Web link' },
];
