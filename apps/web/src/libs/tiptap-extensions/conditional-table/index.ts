import type { Node as PMNode, Schema } from '@tiptap/pm/model';
import { Extension } from '@tiptap/core';
import {
  Table,
  TableCell,
  TableHeader,
  TableKit,
  TableRow,
} from '@tiptap/extension-table';

const pickNode = (schema: Schema, ...keys: string[]) => {
  for (const k of keys) {
    const node = (schema.nodes as any)[k];
    if (node) return { key: k, node };
  }
  return null;
};

export const createPMTable = (
  schema: Schema,
  rows: number,
  cols: number,
  withHeaderRow = false
): PMNode => {
  const tableEntry = pickNode(schema, 'table', 'table_node', 'tableNode');
  const tableRowEntry = pickNode(
    schema,
    'table_row',
    'tableRow',
    'tableRowNode'
  );
  const tableCellEntry = pickNode(
    schema,
    'table_cell',
    'tableCell',
    'tableCellNode'
  );
  const tableHeaderEntry = pickNode(
    schema,
    'table_header',
    'tableHeader',
    'tableHeaderNode'
  );
  const paragraphEntry = pickNode(schema, 'paragraph', 'p');

  if (
    !tableEntry ||
    !tableRowEntry ||
    !tableCellEntry ||
    !tableHeaderEntry ||
    !paragraphEntry
  ) {
    const available = Object.keys(schema.nodes).join(', ');
    throw new Error(
      `Table nodes are missing in the schema. Available node keys: ${available}`
    );
  }

  const table = tableEntry.node;
  const tableRow = tableRowEntry.node;
  const tableCell = tableCellEntry.node;
  const tableHeader = tableHeaderEntry.node;
  const paragraph = paragraphEntry.node;

  const makeCell = (isHeader: boolean) =>
    (isHeader ? tableHeader : tableCell).create({}, paragraph.create());

  const rowNodes: PMNode[] = [];

  for (let r = 0; r < rows; r++) {
    const isHeaderRow = withHeaderRow && r === 0;
    const cells: PMNode[] = [];

    for (let c = 0; c < cols; c++) {
      cells.push(makeCell(isHeaderRow));
    }

    rowNodes.push(tableRow.create({}, cells));
  }

  return table.create({}, rowNodes);
};

export const ConditionalTable = Table.extend({
  renderHTML({
    node,
    HTMLAttributes,
  }: {
    node: PMNode;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    let tableElement: [string, Record<string, unknown>, number];

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;
      const preservedAttrs: Record<string, unknown> = {};

      if (
        attrs.originalAttributes &&
        typeof attrs.originalAttributes === 'object'
      ) {
        Object.assign(preservedAttrs, attrs.originalAttributes);
      }

      if (attrs.style) preservedAttrs.style = attrs.style;
      if (attrs.class) preservedAttrs.class = attrs.class;
      if (attrs.dataset && typeof attrs.dataset === 'object') {
        Object.assign(preservedAttrs, attrs.dataset);
      }

      tableElement = ['table', preservedAttrs, 0];
    } else {
      const parentExtension = (this as unknown as { parent?: unknown })
        .parent as unknown as {
        renderHTML?: (props: {
          node: PMNode;
          HTMLAttributes: Record<string, unknown>;
        }) => [string, Record<string, unknown>, number];
      };
      const parentResult = parentExtension?.renderHTML?.({
        node,
        HTMLAttributes,
      });

      if (
        parentResult &&
        Array.isArray(parentResult) &&
        parentResult[0] === 'div'
      ) {
        return parentResult;
      }

      tableElement = parentResult ?? ['table', HTMLAttributes, 0];
    }

    return ['div', { class: 'tableWrapper' }, tableElement];
  },
});

export const ConditionalTableRow = TableRow.extend({
  renderHTML({
    node,
    HTMLAttributes,
  }: {
    node: PMNode;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;
      const preservedAttrs: Record<string, unknown> = {};

      if (
        attrs.originalAttributes &&
        typeof attrs.originalAttributes === 'object'
      ) {
        Object.assign(preservedAttrs, attrs.originalAttributes);
      }

      if (attrs.style) preservedAttrs.style = attrs.style;
      if (attrs.class) preservedAttrs.class = attrs.class;
      if (attrs.dataset && typeof attrs.dataset === 'object') {
        Object.assign(preservedAttrs, attrs.dataset);
      }

      return ['tr', preservedAttrs, 0];
    }

    const parentExtension = (this as unknown as { parent?: unknown })
      .parent as unknown as {
      renderHTML?: (props: {
        node: PMNode;
        HTMLAttributes: Record<string, unknown>;
      }) => [string, Record<string, unknown>, number];
    };
    return (
      parentExtension?.renderHTML?.({
        node,
        HTMLAttributes,
      }) ?? ['tr', HTMLAttributes, 0]
    );
  },
});

export const ConditionalTableCell = TableCell.extend({
  renderHTML({
    node: _node,
    HTMLAttributes,
  }: {
    node: PMNode;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    const baseAttrs = (this.options.HTMLAttributes || {}) as Record<
      string,
      unknown
    >;
    const mergedAttrs: Record<string, unknown> = { ...baseAttrs };

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;

      if (
        attrs.originalAttributes &&
        typeof attrs.originalAttributes === 'object'
      ) {
        Object.assign(mergedAttrs, attrs.originalAttributes);
      }

      if (attrs.style) mergedAttrs.style = attrs.style;
      if (attrs.class) mergedAttrs.class = attrs.class;
      if (attrs.dataset && typeof attrs.dataset === 'object') {
        Object.assign(mergedAttrs, attrs.dataset);
      }
    } else {
      Object.assign(mergedAttrs, HTMLAttributes);
    }

    if (HTMLAttributes.colspan !== undefined && HTMLAttributes.colspan !== 1) {
      mergedAttrs.colspan = HTMLAttributes.colspan;
    }
    if (HTMLAttributes.rowspan !== undefined && HTMLAttributes.rowspan !== 1) {
      mergedAttrs.rowspan = HTMLAttributes.rowspan;
    }

    return ['td', mergedAttrs, 0];
  },
  addAttributes() {
    return {
      ...this.parent?.(),
      backgroundColor: {
        default: null,
        renderHTML: (attributes) => {
          if (!attributes.backgroundColor) {
            return {};
          }

          return {
            style: `background-color: ${attributes.backgroundColor}`,
          };
        },
        parseHTML: (element) => {
          return element.style.backgroundColor.replace(/['"]+/g, '');
        },
      },
    };
  },
});

export const ConditionalTableHeader = TableHeader.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      style: {
        default: null,
        parseHTML: (element) => {
          // Get the element's own style
          let style = element.getAttribute('style') || '';

          // Check if background-color is missing but parent (thead) has it
          if (!element.style.backgroundColor) {
            const thead = element.closest('thead');
            if (
              thead &&
              thead instanceof HTMLElement &&
              thead.style.backgroundColor
            ) {
              style = `background-color: ${thead.style.backgroundColor}; ${style}`;
            }
          }

          return style || null;
        },
        renderHTML: (attributes) => {
          if (!attributes.style) return {};
          return { style: attributes.style };
        },
      },
    };
  },

  renderHTML({
    node: __node,
    HTMLAttributes,
  }: {
    node: PMNode;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const baseAttrs = (this.options.HTMLAttributes || {}) as Record<
      string,
      unknown
    >;
    const mergedAttrs: Record<string, unknown> = {
      ...baseAttrs,
      ...HTMLAttributes,
    };

    // Ensure colspan/rowspan are preserved
    if (HTMLAttributes.colspan !== undefined && HTMLAttributes.colspan !== 1) {
      mergedAttrs.colspan = HTMLAttributes.colspan;
    }
    if (HTMLAttributes.rowspan !== undefined && HTMLAttributes.rowspan !== 1) {
      mergedAttrs.rowspan = HTMLAttributes.rowspan;
    }

    return ['th', mergedAttrs, 0];
  },
});

export const ConditionalTableKit = TableKit.extend({
  addExtensions() {
    const parentExtension = (this as unknown as { parent?: unknown })
      .parent as unknown as {
      addExtensions?: () => Extension[];
    };
    const extensions = parentExtension?.addExtensions?.() ?? [];

    return extensions.map((ext: Extension) => {
      if (ext.name === 'table') {
        const tableOptions = this.options.table;
        const config: {
          HTMLAttributes?: Record<string, unknown>;
          allowTableNodeSelection?: boolean;
          lastColumnResizable?: boolean;
          resizable?: boolean;
        } = {};

        if (tableOptions) {
          if (tableOptions.HTMLAttributes) {
            config.HTMLAttributes = tableOptions.HTMLAttributes;
          }
          if (tableOptions.allowTableNodeSelection !== undefined) {
            config.allowTableNodeSelection =
              tableOptions.allowTableNodeSelection;
          }
          if (tableOptions.lastColumnResizable !== undefined) {
            config.lastColumnResizable = tableOptions.lastColumnResizable;
          }
          if (tableOptions.resizable !== undefined) {
            config.resizable = tableOptions.resizable;
          }
        }

        return ConditionalTable.configure(config);
      }
      if (ext.name === 'tableRow') {
        const rowOptions = this.options.tableRow;
        return ConditionalTableRow.configure(
          rowOptions
            ? {
                HTMLAttributes: rowOptions.HTMLAttributes,
              }
            : {}
        );
      }
      if (ext.name === 'tableCell') {
        const cellOptions = this.options.tableCell;
        return ConditionalTableCell.configure(
          cellOptions
            ? {
                HTMLAttributes: cellOptions.HTMLAttributes,
              }
            : {}
        );
      }
      if (ext.name === 'tableHeader') {
        const headerOptions = this.options.tableHeader;
        return ConditionalTableHeader.configure(
          headerOptions
            ? {
                HTMLAttributes: headerOptions.HTMLAttributes,
              }
            : {}
        );
      }
      return ext;
    });
  },
});

export const ConditionalTableCommands = Extension.create({
  name: 'conditionalTableCommands',

  addCommands() {
    return {
      insertTable:
        ({ rows = 3, cols = 3, withHeaderRow = true } = {}) =>
        ({ editor, commands }) => {
          const schema = editor.schema;
          const tableNode = createPMTable(schema, rows, cols, withHeaderRow);
          return commands.insertContent(tableNode);
        },

      deleteTable:
        () =>
        ({ state, dispatch }) => {
          const { $from } = state.selection;

          // Traverse up the tree to find the table node
          let tableDepth = -1;
          for (let depth = $from.depth; depth > 0; depth--) {
            const node = $from.node(depth);
            if (node.type.name === 'table') {
              tableDepth = depth;
              break;
            }
          }

          if (tableDepth === -1) return false;

          const tableNode = $from.node(tableDepth);
          const tablePos = $from.before(tableDepth);

          const tr = state.tr.delete(tablePos, tablePos + tableNode.nodeSize);

          if (dispatch) dispatch(tr);
          return true;
        },
    };
  },
});
