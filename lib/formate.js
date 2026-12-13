export const formatActions = (actions = []) => {
  const map = {};

  actions.forEach((route) => {
    const parts = route.split("/").filter(Boolean);

    const resource = parts[1]; // author
    let action = parts[2] || "view";

    if (action === ":id") action = "view";

    if (!map[resource]) map[resource] = new Set();
    map[resource].add(action);
  });

  return Object.entries(map)
    .map(([resource, acts]) => {
      const formattedActions = Array.from(acts)
        .map((a) => a.charAt(0).toUpperCase() + a.slice(1))
        .join(", ");

      return `${resource.charAt(0).toUpperCase() + resource.slice(1)}: ${formattedActions}`;
    })
    .join(" | ");
};
