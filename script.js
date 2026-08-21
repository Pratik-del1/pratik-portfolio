// Keep all personal links in one place.
// No framework or build step is required.

const GITHUB = "https://github.com/Pratik-del1";
const LINKEDIN = "https://www.linkedin.com/in/pratik-srivastava-43b77022a/";
const EMAIL = "pratik.29may@gmail.com";

document.getElementById("githubLink").href = GITHUB;
document.getElementById("linkedinLink").href = LINKEDIN;
document.getElementById("emailLink").href = `mailto:${EMAIL}`;
document.getElementById("contactEmail").href =
  `mailto:${EMAIL}?subject=Website%20Project%20Inquiry`;
