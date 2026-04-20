const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const getPublicImageUrl = (path: string | undefined | null) => {
  if (!path) return "https://via.placeholder.com/400x400?text=No+Image";
  if (path.startsWith("http")) return path;
  
  // Clean up leading slashes to avoid double slashes
  const cleanPath = path.startsWith("/") ? path.substring(1) : path;
  
  // If the path is relative, prefix it with the API base URL
  // The API serves images from /uploads
  return `${API_URL}/${cleanPath}`;
};
