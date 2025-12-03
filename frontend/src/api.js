function getCSRFToken() {
  const m = document.cookie.match(/csrftoken=([^;]+)/);
  return m ? m[1] : null;
}


export async function fetchCourse() {
  const res = await fetch("/api/course/1", {
    credentials: "include"
  });
  return res.json();
}

export async function sendProgress({ courseId, slideIndex, payload }) {
  await fetch("/api/progress", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", "X-CSRFToken": getCSRFToken()},
    body: JSON.stringify({
      course_id: courseId,
      slide: slideIndex,
      data: payload
    })
  });
}
