import selectorParser from 'postcss-selector-parser';

const materiaStyles = /[/\\]@bruceblay[/\\]materia-ui[/\\]dist[/\\]mako\.css$/;
const usedComponentClass =
  /^mako-(?:(?:window|card|badge)(?:-|$)|button(?:--|$))/;

function isMateriaRule(node) {
  return materiaStyles.test(node.source?.input.file ?? '');
}

const trimMateriaStyles = {
  postcssPlugin: 'trim-materia-styles',

  Once(root) {
    root.walkRules((rule) => {
      if (!isMateriaRule(rule) || rule.parent?.name?.endsWith('keyframes')) {
        return;
      }

      // Keep global/theme rules and all variants of the components we render.
      const selectors = selectorParser()
        .astSync(rule.selector)
        .nodes.filter((selector) =>
          selector.nodes.every(
            (node) =>
              node.type !== 'class' || usedComponentClass.test(node.value),
          ),
        );

      if (selectors.length) {
        rule.selector = selectors.join(',');
      } else {
        rule.remove();
      }
    });

    root.walkAtRules('media', (rule) => {
      if (isMateriaRule(rule) && rule.nodes?.length === 0) rule.remove();
    });
  },
};

export default {
  plugins: [trimMateriaStyles],
};
