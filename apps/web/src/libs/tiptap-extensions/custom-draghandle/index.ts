import type { Slice } from '@tiptap/pm/model';
import type { EditorView } from '@tiptap/pm/view';
import { Extension } from '@tiptap/core';
import { NodeSelection, Plugin, PluginKey } from '@tiptap/pm/state';
import { dropPoint } from '@tiptap/pm/transform';

export const CustomDragHandle = Extension.create({
  name: 'customDragHandle',

  addOptions() {
    return {
      handleWidth: 24,
      handleClass: 'tiptap-drag-handle',
      draggableNodes: [
        'paragraph',
        'heading',
        'listItem',
        'blockquote',
        'table',
      ],
    };
  },

  addProseMirrorPlugins() {
    const { draggableNodes, handleClass, handleWidth } = this.options;

    let draggedNodePos: number | null = null;
    let draggedSlice: Slice | null = null;
    let isDragging = false;

    return [
      new Plugin({
        key: new PluginKey('custom-drag-handle'),

        props: {
          handleDOMEvents: {
            drop(view, event) {
              if (draggedNodePos === null || !draggedSlice) {
                return false;
              }

              event.preventDefault();

              const coordinates = { left: event.clientX, top: event.clientY };
              const posAtCoords = view.posAtCoords(coordinates);

              if (!posAtCoords) {
                return true;
              }

              const dropPos = dropPoint(
                view.state.doc,
                posAtCoords.pos,
                draggedSlice
              );

              if (dropPos === null) {
                return true;
              }

              const { tr } = view.state;

              const node = view.state.doc.nodeAt(draggedNodePos);
              if (!node) return true;

              const deleteFrom = draggedNodePos;
              const deleteTo = draggedNodePos + node.nodeSize;

              let adjustedDropPos = dropPos;
              if (dropPos > deleteFrom) {
                adjustedDropPos = dropPos - node.nodeSize;
              }

              tr.delete(deleteFrom, deleteTo);
              tr.insert(adjustedDropPos, node);

              view.dispatch(tr);

              draggedNodePos = null;
              draggedSlice = null;

              return true;
            },

            dragover(_view, event) {
              if (draggedNodePos !== null) {
                event.preventDefault();
              }
              return false;
            },
          },
        },

        view: (editorView) => {
          const wrapper = document.createElement('div');
          wrapper.style.position = 'relative';
          wrapper.style.width = '0';
          wrapper.style.height = '0';
          wrapper.style.overflow = 'visible';
          wrapper.style.paddingRight = '4px';

          const handle = document.createElement('div');
          handle.className = handleClass;
          handle.draggable = true;
          handle.style.position = 'absolute';
          handle.style.pointerEvents = 'auto';
          handle.style.cursor = 'grab';
          handle.style.display = 'none';
          handle.style.zIndex = '50';
          handle.classList.add('text-tertiary');
          handle.innerHTML =
            '<svg width="16" height="16" fill="none" viewBox="0 0 16 16" class="text-tertiary size-6 p-1 rounded-full hover:bg-fill-hover top-0"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="currentStroke" d="M6 8.668a.667.667 0 1 0 0-1.333.667.667 0 0 0 0 1.333ZM6 4.001a.667.667 0 1 0 0-1.333.667.667 0 0 0 0 1.333ZM6 13.335A.667.667 0 1 0 6 12a.667.667 0 0 0 0 1.334ZM10 8.668a.667.667 0 1 0 0-1.333.667.667 0 0 0 0 1.333ZM10 4.001a.667.667 0 1 0 0-1.333.667.667 0 0 0 0 1.333ZM10 13.335a.667.667 0 1 0 0-1.333.667.667 0 0 0 0 1.333Z" /></svg>';

          wrapper.appendChild(handle);
          editorView.dom.parentElement?.insertBefore(wrapper, editorView.dom);

          let currentNodePos: number | null = null;
          let currentNodeDom: HTMLElement | null = null;

          const findDraggableNode = (
            view: EditorView,
            target: HTMLElement
          ): { pos: number; dom: HTMLElement } | null => {
            let el: HTMLElement | null = target;

            while (el && el !== view.dom) {
              try {
                const pos = view.posAtDOM(el, 0);
                const $pos = view.state.doc.resolve(pos);

                for (let depth = $pos.depth; depth >= 1; depth--) {
                  const node = $pos.node(depth);

                  if (draggableNodes.includes(node.type.name)) {
                    const nodePos = $pos.before(depth);
                    const nodeDom = view.nodeDOM(nodePos) as HTMLElement | null;

                    if (nodeDom) {
                      return { pos: nodePos, dom: nodeDom };
                    }
                  }
                }
              } catch {
                // posAtDOM can throw if element isn't in editor
              }

              el = el.parentElement;
            }

            return null;
          };

          const onMouseMove = (event: MouseEvent) => {
            // Don't update handle while dragging
            if (isDragging) {
              return;
            }

            const target = event.target as HTMLElement;

            // Check if hovering over handle or its children (SVG, path, etc.)
            if (handle.contains(target)) {
              return;
            }

            if (!target || !editorView.dom.contains(target)) {
              handle.style.display = 'none';
              currentNodePos = null;
              currentNodeDom = null;
              return;
            }

            const result = findDraggableNode(editorView, target);

            if (!result) {
              handle.style.display = 'none';
              currentNodePos = null;
              currentNodeDom = null;
              return;
            }

            const { pos, dom } = result;

            const nodeRect = dom.getBoundingClientRect();
            const editorRect = editorView.dom.getBoundingClientRect();

            const top = nodeRect.top - editorRect.top;
            const left = nodeRect.left - editorRect.left - handleWidth;

            handle.style.top = `${top}px`;
            handle.style.left = `${left}px`;
            handle.style.display = 'flex';
            handle.style.height = `${handleWidth}px`;

            currentNodePos = pos;
            currentNodeDom = dom;
          };

          // Prevent handle from hiding on mousedown
          handle.addEventListener('mousedown', (event) => {
            event.stopPropagation();
          });

          handle.addEventListener('dragstart', (event) => {
            if (currentNodePos === null || !event.dataTransfer) return;

            const node = editorView.state.doc.nodeAt(currentNodePos);
            if (!node) return;

            isDragging = true;
            draggedNodePos = currentNodePos;
            draggedSlice = node.slice(0);

            const selection = NodeSelection.create(
              editorView.state.doc,
              currentNodePos
            );
            editorView.dispatch(editorView.state.tr.setSelection(selection));

            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('application/x-tiptap-drag', 'true');

            if (currentNodeDom) {
              event.dataTransfer.setDragImage(currentNodeDom, 0, 0);
            }

            handle.style.cursor = 'grabbing';
          });

          handle.addEventListener('dragend', () => {
            isDragging = false;
            handle.style.cursor = 'grab';
            handle.style.display = 'none';
            draggedNodePos = null;
            draggedSlice = null;
          });

          document.addEventListener('mousemove', onMouseMove);

          return {
            update() {
              if (currentNodePos !== null && !isDragging) {
                if (currentNodePos >= editorView.state.doc.content.size) {
                  handle.style.display = 'none';
                  currentNodePos = null;
                  currentNodeDom = null;
                }
              }
            },
            destroy() {
              wrapper.remove();
              document.removeEventListener('mousemove', onMouseMove);
            },
          };
        },
      }),
    ];
  },
});
