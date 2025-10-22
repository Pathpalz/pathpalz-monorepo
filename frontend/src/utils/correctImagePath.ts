export const correctImgPath = (path: string | undefined) => {
  if (path && !path.startsWith("http")) {
    return path;
  }
  if (!path || path === undefined) return "";
  const disintegratePath = path.split("/");
  const pathLength = path.split("/").length;
  const newpath = `https://service.pathpalz.com/service/storage/app/public/${
    disintegratePath[pathLength - 2]
  }/${disintegratePath[pathLength - 1]}`;
  return newpath;
};
