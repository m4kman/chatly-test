import type { Extension } from '@tiptap/core';
import type { Node } from '@tiptap/pm/model';
import {
  BulletList,
  ListItem,
  ListKit,
  OrderedList,
  TaskItem,
  TaskList,
} from '@tiptap/extension-list';

export const ConditionalListItem = ListItem.extend({
  renderHTML({
    node,
    HTMLAttributes,
  }: {
    node: Node;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle: _hadOriginalStyle, ...attrs } =
        HTMLAttributes;
      const safe: Record<string, unknown> = {};

      if (attrs.style) safe.style = attrs.style;
      if (attrs.class) safe.class = attrs.class;
      if (attrs.dataset && typeof attrs.dataset === 'object') {
        Object.assign(safe, attrs.dataset);
      }

      return ['li', safe, 0];
    }

    const parentExtension = (this as unknown as { parent?: unknown })
      .parent as unknown as {
      renderHTML?: (props: {
        node: Node;
        HTMLAttributes: Record<string, unknown>;
      }) => [string, Record<string, unknown>, number];
    };
    return (
      parentExtension?.renderHTML?.({ node, HTMLAttributes }) ?? [
        'li',
        HTMLAttributes,
        0,
      ]
    );
  },
});

export const ConditionalTaskItem = TaskItem.extend({
  renderHTML({
    node,
    HTMLAttributes,
  }: {
    node: Node;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;
      const safe: Record<string, unknown> = {};

      if (attrs.style) safe.style = attrs.style;
      if (attrs.class) safe.class = attrs.class;
      if (attrs.dataset && typeof attrs.dataset === 'object') {
        Object.assign(safe, attrs.dataset);
      }

      return ['li', safe, 0];
    }

    const parentExtension = (this as unknown as { parent?: unknown })
      .parent as unknown as {
      renderHTML?: (props: {
        node: Node;
        HTMLAttributes: Record<string, unknown>;
      }) => [string, Record<string, unknown>, number];
    };
    return (
      parentExtension?.renderHTML?.({ node, HTMLAttributes }) ?? [
        'li',
        HTMLAttributes,
        0,
      ]
    );
  },
});

export const ConditionalBulletList = BulletList.extend({
  renderHTML({
    node: _node,
    HTMLAttributes,
  }: {
    node: Node;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;
      return ['ul', attrs, 0];
    }

    const configuredAttrs =
      (this.options.HTMLAttributes as Record<string, unknown>) ?? {};
    const mergedAttrs = { ...configuredAttrs, ...HTMLAttributes };

    const { __hadOriginalStyle: _hadOriginalStyle, ...finalAttrs } =
      mergedAttrs;

    return ['ul', finalAttrs, 0];
  },
});

export const ConditionalOrderedList = OrderedList.extend({
  renderHTML({
    node: _node,
    HTMLAttributes,
  }: {
    node: Node;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;
      return ['ol', attrs, 0];
    }

    const configuredAttrs =
      (this.options.HTMLAttributes as Record<string, unknown>) ?? {};
    const mergedAttrs = { ...configuredAttrs, ...HTMLAttributes };

    const { __hadOriginalStyle: _hadOriginalStyle, ...finalAttrs } =
      mergedAttrs;

    return ['ol', finalAttrs, 0];
  },
});

export const ConditionalTaskList = TaskList.extend({
  renderHTML({
    node: _node,
    HTMLAttributes,
  }: {
    node: Node;
    HTMLAttributes: Record<string, unknown>;
  }) {
    const hasOriginalStyle = HTMLAttributes.__hadOriginalStyle === true;

    if (hasOriginalStyle) {
      const { __hadOriginalStyle, ...attrs } = HTMLAttributes;
      return ['ul', attrs, 0];
    }

    const configuredAttrs =
      (this.options.HTMLAttributes as Record<string, unknown>) ?? {};
    const mergedAttrs = { ...configuredAttrs, ...HTMLAttributes };

    const { __hadOriginalStyle: _hadOriginalStyle, ...finalAttrs } =
      mergedAttrs;

    return ['ul', finalAttrs, 0];
  },
});

export const ConditionalListKit = ListKit.extend({
  addExtensions() {
    const parentExtension = (this as unknown as { parent?: unknown })
      .parent as unknown as {
      addExtensions?: () => Extension[];
    };
    const extensions = parentExtension?.addExtensions?.() ?? [];
    return extensions.map((ext: Extension) => {
      if (ext.name === 'bulletList') {
        return ConditionalBulletList.configure({
          HTMLAttributes: ext.options.HTMLAttributes,
        });
      }
      if (ext.name === 'orderedList') {
        return ConditionalOrderedList.configure({
          HTMLAttributes: ext.options.HTMLAttributes,
        });
      }
      if (ext.name === 'taskList') {
        return ConditionalTaskList.configure({
          HTMLAttributes: ext.options.HTMLAttributes,
        });
      }
      if (ext.name === 'listItem') {
        return ConditionalListItem.configure({
          HTMLAttributes: ext.options.HTMLAttributes,
        });
      }
      if (ext.name === 'taskItem') {
        return ConditionalTaskItem.configure({
          HTMLAttributes: ext.options.HTMLAttributes,
        });
      }
      return ext;
    });
  },
});
