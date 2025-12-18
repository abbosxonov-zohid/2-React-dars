export function getImageUrl(person, size = "s") {
  return (
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHJZQt6IwQJmtV0fXyAYKb8NwJP9YeLzvwhw&s" +
    person.imageId +
    size +
    ".jpg"
  );
}
