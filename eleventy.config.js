export default function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy("src/images");
    eleventyConfig.addPassthroughCopy("src/style.css");

    // Escape content from the CMS so editors can't accidentally break the HTML.
    eleventyConfig.setNunjucksEnvironmentOptions({ autoescape: true });

    // Split a text box into paragraphs on blank lines.
    eleventyConfig.addFilter("paragraphs", (text) =>
        String(text || "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
    );

    return {
        dir: { input: "src", output: "_site" },
    };
}
