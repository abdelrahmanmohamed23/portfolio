import toTimestamp from "./toTimestamp";
function sortByPublishedAt(projects, direction) {
  const dir = direction === 'newest' ? -1 : 1;

  return projects
    .map((project, index) => ({
      project,
      index,
      time: toTimestamp(project.publishedAt),
    }))
    .sort((a, b) => {
  
      if (a.time !== null && b.time !== null) {
        if (a.time !== b.time) return (a.time - b.time) * dir;
        return a.index - b.index;
      }

     
      if (a.time !== null) return -1;
      if (b.time !== null) return 1;

     
      return a.index - b.index;
    })
    .map((item) => item.project);
}

export default sortByPublishedAt;