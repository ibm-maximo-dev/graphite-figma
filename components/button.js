/*
 * Licensed Materials - Property of IBM
 *
 * 5724-U18, 5737-M66
 *
 * (C) Copyright IBM Corp. 2020,2024 All Rights Reserved
 *
 * US Government Users Restricted Rights - Use, duplication or
 * disclosure restricted by GSA ADP Schedule Contract with
 * IBM Corp.
 */

import PropTypes from './validation/CustomPropTypes';

const registry = {
  name: 'button',
  description: 'A simple button component.',

  category: 'form',

  props: {
    'class-name': {
      type: 'string',
      description: 'Optional class name to be applied to the component.'
    },

    disabled: {
      type: 'bool',
      description: 'Use when the user cannot proceed until an input is collected.'
    },

    label: {
      type: 'string',
      description: 'Text that is displayed on the button.',
      localizable: true,
      format: true
    },

    loading: {
      type: 'bool',
      description: 'Toggle the busy indicator on the button.'
    },
    'dark-disabled': {
      type: 'bool',
      description: 'Adds gray background to disabled touch theme button.'
    },
    kind: {
      type: {
        oneOf: [
          {
            value: 'primary',
            description: 'For the principal call to action on the page.'
          },
          {
            value: 'secondary',
            description: 'For secondary actions on each page.'
          },
          {
            value: 'ghost',
            description: 'When an action does not require primary dominance on the page.'
          },
          {
            value: 'tertiary',
            description: 'A button with no transparent background color, but with defined border.'
          },
          {
            value: 'danger',
            description:
              'When an action has potentially destructive effects on the user’s data (delete, remove, etc).'
          },
          {
            value: 'alert',
            description: 'When an action need a alert warning.'
          }
        ],
        oneOfType: 'string'
      },
      description: 'Different types of buttons.'
    },

    'hover-tooltip': {
      type: 'string',
      description: 'Adds a small string tooltip to display on mouse hover.',
      localizable: true
    },

    'disable-focus': {
      type: 'bool',
      description: 'Show tooltip only on hover and not on focus.',
      default: false
    },

    icon: {
      type: 'string',
      description: 'Shows a button with an icon.'
    },

    'icon-aria-label': {
      type: 'string',
      description: 'Optional aria label for icon.',
      localizable: true
    },

    'on-click': {
      type: 'event',
      description: 'Callback method for when the button is clicked.'
    },
    'on-click-arg': {
      type: 'string',
      description: 'Optional argument to pass to the on-click event.'
    },
    small: {
      type: 'bool',
      description: 'Adjust the size of a button to make it small or regular size.',
      default: true
    },
    fill: {
      type: 'bool',
      description:
        'Enables the full width button, applicable only for kind primary and alert. For kind primary, it has fixed icon positions chevron icon on the right and custom icon in the left. For kind alert, is has fixed icon positions chevron icon on the right and location hazard filled icon on the left.',
      default: false
    },
    disconnected: {
      type: 'bool',
      description:
        'Enables disconnected disabled mode in a button, applicable only on touch theme without fill. OnClick will show a tool tip with disconnected message.',
      default: false
    },
    'disconnected-message': {
      type: 'string',
      description: 'Text that is displayed on tool tip when disconnected is enabled.',
      localizable: true,
      format: true
    },
    'tooltip-text': {
      type: 'string',
      description: 'Text that will appear in the tooltip for the element.',
      localizable: true,
      format: true
    },

    hidden: {
      type: 'bool',
      description: 'Show or hide the button when it is true or false.',
      default: false
    },

    padding: {
      type: 'bool',
      description: 'If false button will have padding removed when touch theme is active.'
    },

    'tag-value': {
      type: 'number',
      description: 'Number value to be displayed as tag content.'
    },

    'tag-value-limit': {
      type: 'number',
      description: 'Number used to truncate the tag-value and for display along with (+) sign.',
      default: 99
    },

    'tag-type': {
      type: {
        oneOf: [
          {
            value: 'red',
            description: 'Causes the background color of tag into red.'
          },
          {
            value: 'magenta',
            description: 'Causes the background color of tag into magenta.'
          },
          {
            value: 'purple',
            description: 'Causes the background color of tag into purple.'
          },
          {
            value: 'blue',
            description: 'Causes the background color of tag into blue.'
          },
          {
            value: 'cyan',
            description: 'Causes the background color of tag into cyan.'
          },
          {
            value: 'teal',
            description: 'Causes the background color of tag into teal.'
          },
          {
            value: 'green',
            description: 'Causes the background color of tag into green.'
          },
          {
            value: 'cool-gray',
            description: 'Causes the background color of tag into cool-gray.'
          },
          {
            value: 'warm-gray',
            description: 'Causes the background color of tag into warm-gray.'
          },
          {
            value: 'dark-red',
            description: 'Causes the background color of tag into dark-red.'
          },
          {
            value: 'dark-gray',
            description: 'Causes the background color of tag into dark-gray.'
          }
        ],
        oneOfType: 'string'
      },
      description: 'Different types of tags.'
    },

    'icon-placement': {
      type: 'string',
      description: 'Optional argument to inform the icon placement - start/end.'
    },

    'action-icon': {
      type: 'bool',
      description: 'Enables action icon in a button, applicable only on touch theme.',
      default: false
    },

    'action-icon-name': {
      type: 'string',
      description: 'Shows a button with an action icon.'
    },

    'action-icon-fill': {
      type: {
        oneOf: [
          {
            value: 'red',
            description: 'Causes the icon color into red.'
          },
          {
            value: 'magenta',
            description: 'Causes the icon color into magenta.'
          },
          {
            value: 'purple',
            description: 'Causes the icon color into purple.'
          },
          {
            value: 'blue',
            description: 'Causes the icon color into blue.'
          },
          {
            value: 'cyan',
            description: 'Causes the icon color into cyan.'
          },
          {
            value: 'teal',
            description: 'Causes the icon color into teal.'
          },
          {
            value: 'green',
            description: 'Causes the icon color into green.'
          },
          {
            value: 'white',
            description: 'Causes the icon color into white.'
          },
          {
            value: 'gray',
            description: 'Causes the icon color into gray.'
          }
        ],
        oneOfType: 'string'
      },
      description: 'Different types of icon colors.',
      default: ''
    },

    overflow: {
      type: 'bool',
      description: `Set to true to make it an overflow batch action, applicable only when used with 'selected-actions' slot of table.`,
      default: false
    },

    separator: {
      type: 'bool',
      description: `Set to true to add a divider above the batch action, applicable only when used with 'selected-actions' slot of table.`,
      default: false
    },

    'is-delete': {
      type: 'bool',
      description: `Set to true when the batch action is a delete operation, applicable only when used with 'selected-actions' slot of table.`,
      default: false
    }
  },

  children: ['tooltip'],

  samples: [
    {
      name: 'With on click, defaults to primary button.',
      source: `<button label="Log In" on-click="handleLogin" />`
    },
    {
      name: 'As a link.',
      source: `<button label="Log In" kind="ghost" on-click="handleLogin" />`
    },
    {
      name: 'As disabled, unclickable, with icon.',
      source: `<button label="Log In" disabled="true" icon="carbon:add" on-click="doAdd" />`
    },
    {
      name: 'Button with tooltip text defined.',
      source: `<button label="Log In" icon="carbon:add" on-click="handleLogin" tooltip-text="Lorem ipsum dolor sit amet consectetur adipiscing elit" />`
    },
    {
      name: 'Tertiary button with icon and fill true.',
      source: `<button label="Add" kind="tertiary" icon="carbon:add" fill="true"/>`
    },
    {
      name: 'Button with tooltip containing text content, button, and link.',
      source: `<button label="Log In" icon="carbon:add" on-click="handleLogin">
          <tooltip id="buttonToolTip">
              <label slot="content" wrap="true" id="label1" label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."/>
              <link slot="link" id="link1" url="www.ibm.com" label="Learn more"/>
              <button slot="button" label="Click here" on-click="clickMe" id="btn1"/>
            </tooltip>
        </button>`
    },
    {
      name: 'Button with tooltip containing text content and button.',
      source: `<button label="Log In" icon="carbon:add" on-click="handleLogin">
          <tooltip id="buttonToolTip2">
              <label slot="content" wrap="true" id="label2" label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."/>
              <button slot="button" label="Click here" on-click="clickMe" id="btn2"/>
            </tooltip>
        </button>`
    },
    {
      name: 'Button with tooltip containing text content.',
      source: `<button label="Log In" icon="carbon:add" on-click="handleLogin">
          <tooltip id="buttonToolTip3">
              <label slot="content" wrap="true" id="label3" label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."/>
            </tooltip>
        </button>`
    },
    {
      name: 'Button with tooltip containing text content and link.',
      source: `<button label="Log In" icon="carbon:add" on-click="handleLogin">
          <tooltip id="buttonToolTip4">
              <label slot="content" wrap="true" id="label4" label="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."/>
              <link slot="link" id="link2" url="www.ibm.com" label="Learn more"/>
            </tooltip>
        </button>`
    },
    {
      name: 'Button with tag (Displayed only in touch theme).',
      source: `<button label="Tools" icon="carbon:tools" kind="ghost" tag-value="6" icon-placement="start" tag-type="dark-gray" />`
    },
    {
      name: 'Button with truncated tag value (Displayed only in touch theme).',
      source: `<button label="Inspections" kind="secondary" icon="carbon:document" tag-value="15" tag-value-limit="10" tag-type="red" />`
    },
    {
      name: 'Button with action icon (Displayed only in touch theme).',
      source: `<button kind="secondary" action-icon="true" action-icon-name="Carbon:error--filled"/>`
    },
    {
      name: 'Button with kind alert and fill true.',
      source: `<button kind="alert" fill="true" label="Safety plan"/>`
    }
  ],
  config: {
    draggable: true
  }
};

PropTypes.addHidden(registry);
PropTypes.addCommonNavigation(registry);

export default registry;
