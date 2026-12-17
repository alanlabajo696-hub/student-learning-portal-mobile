export const API_URL =  "http://172.21.176.13:8000/api";

export type User = {
  id: number;
  name: string;
  email: string;
};

export type Course = {
  id: number;
  title: string;
  students_count: number;
  is_enrolled: boolean;
};

export type Comment = {
  id: number;
  body: string;
  user: {
    id: number | null;
    name: string | null;
  };
  created_at: string;
};

export type Discussion = {
  id: number;
  title: string;
  body: string;
  user: User;
  comments_count: number;
  comments?: Comment[];
  created_at: string;
  updated_at: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    current_page: number;
    last_page: number;
    total: number;
  };
};

export type AuthData = {
  user: User;
  token: string;
  token_type: string;
};

type RequestOptions = {
  method?: string;
  token?: string;
  body?: unknown;
};

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      method: options.method || "GET",
      headers,
      body:
        options.body !== undefined
          ? JSON.stringify(options.body)
          : undefined,
    });
  } catch {
    throw new Error(
      "Cannot connect to Laravel. Check your Wi-Fi and server."
    );
  }

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 422 && result?.errors) {
      const firstError = Object.values(
        result.errors
      ).flat()[0];

      throw new Error(String(firstError || result.message));
    }

    throw new Error(
      result?.message || `Request failed (${response.status}).`
    );
  }

  return result as T;
}

// AUTHENTICATION

export function apiLogin(email: string, password: string) {
  return apiRequest<ApiResponse<AuthData>>("/login", {
    method: "POST",
    body: { email, password },
  });
}

export function apiRegister(
  name: string,
  email: string,
  password: string
) {
  return apiRequest<ApiResponse<AuthData>>("/register", {
    method: "POST",
    body: {
      name,
      email,
      password,
      password_confirmation: password,
    },
  });
}

export function apiMe(token: string) {
  return apiRequest<ApiResponse<User>>("/me", { token });
}

export function apiLogout(token: string) {
  return apiRequest<ApiResponse<null>>("/logout", {
    method: "POST",
    token,
  });
}

// COURSES

export function getCourses(token: string) {
  return apiRequest<ApiResponse<Course[]>>("/courses", {
    token,
  });
}

export function getMyCourses(token: string) {
  return apiRequest<ApiResponse<Course[]>>("/my-courses", {
    token,
  });
}

export function getCourse(token: string, id: number) {
  return apiRequest<ApiResponse<Course>>(`/courses/${id}`, {
    token,
  });
}

export function enrollCourse(token: string, id: number) {
  return apiRequest<ApiResponse<Course>>(
    `/courses/${id}/enroll`,
    {
      method: "POST",
      token,
    }
  );
}

export function unenrollCourse(token: string, id: number) {
  return apiRequest<ApiResponse<null>>(
    `/courses/${id}/enroll`,
    {
      method: "DELETE",
      token,
    }
  );
}

// DISCUSSIONS

export function getDiscussions(token: string) {
  return apiRequest<ApiResponse<Discussion[]>>("/posts", {
    token,
  });
}

export function getDiscussion(token: string, id: number) {
  return apiRequest<ApiResponse<Discussion>>(`/posts/${id}`, {
    token,
  });
}

export function createDiscussion(
  token: string,
  title: string,
  body: string
) {
  return apiRequest<ApiResponse<Discussion>>("/posts", {
    method: "POST",
    token,
    body: { title, body },
  });
}

export function updateDiscussion(
  token: string,
  id: number,
  title: string,
  body: string
) {
  return apiRequest<ApiResponse<Discussion>>(`/posts/${id}`, {
    method: "PUT",
    token,
    body: { title, body },
  });
}

export function deleteDiscussion(token: string, id: number) {
  return apiRequest<ApiResponse<null>>(`/posts/${id}`, {
    method: "DELETE",
    token,
  });
}

// COMMENTS

export function createComment(
  token: string,
  postId: number,
  body: string
) {
  return apiRequest<ApiResponse<Comment>>(
    `/posts/${postId}/comments`,
    {
      method: "POST",
      token,
      body: { body },
    }
  );
}
