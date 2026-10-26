"use strict";

const visitor = require("peggy/lib/compiler/visitor");
const internalUtils = require("../utils");

module.exports = function(ast, _options, session) {
  const annotate = visitor.build({
    class(node) {
      // Need unicode modifier (u) for preg_match() if multibyte characters are part of class
      // However, if the class can use a char code class, we don't want the unicode flag
      if (node.unicode === false
        && node.parts.flat().some(part => part.codePointAt(0) > 0x7F)
        && !internalUtils.canUseCharCodeClass(node.parts, node)
      ) {
        session.info(
          "Setting unicode flag for class at location:",
          node.location
        );
        node.unicode = true;
      }
    },
  });

  annotate(ast);
};
