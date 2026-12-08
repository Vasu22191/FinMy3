export function getAppsScriptUrl() {
  return (
    process.env["GOOGLE_APPS_SCRIPT_URL"]?.trim() ||
    // Existing Vercel deployments can migrate without a gap in enquiry delivery.
    process.env["VITE_GOOGLE_APPS_SCRIPT_URL"]?.trim() ||
    import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL?.trim() ||
    ""
  );
}
