import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function header() {
  const header = generateElement("div", {
    class: "iknow_tm_topbar smaller onepage"
  },
    generateElement("div", { class: "topbar_inner" },
      generateElement("div", { class: "logo" },
        generateElement("a", { href: "#" },
          generateElement("img", { src: siteData.header.logo }))
      ),
      generateElement("div", { class: "iknow_tm_button" },
        generateElement("a", { href: siteData.header.cvLink }, siteData.header.cvText)
      )
    )
  );
  return header;
}

export default header;