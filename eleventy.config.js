export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/images");
    eleventyConfig.addPassthroughCopy("src/style.css");

    // Escape content from the CMS so editors can't accidentally break the HTML.
    // Rich-text fields hold HTML from the CMS editor and are output with `| safe`.
    eleventyConfig.setNunjucksEnvironmentOptions({ autoescape: true });

    return {
        dir: { input: "src", output: "_site" },
    };
}
