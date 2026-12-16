// Keep paths and query parameters from published links and installed releases.
export default {
  fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "toolchain.pyahu.io") {
      url.hostname = "tools.pyahu.io";
      return Response.redirect(url, 308);
    }
    return env.ASSETS.fetch(request);
  },
};
