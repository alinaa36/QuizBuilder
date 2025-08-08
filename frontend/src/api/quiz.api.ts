import axios from "axios";

type ApiCallParams = {
  page?: number;
  limit?: number;
  query?: Record<string, any>;
  body?: any;
  id?: string | number;
};

const apiUrl = process.env.REACT_APP_API_URL;

export async function getQuizzes() {
  try {
    const response = await axios.get(`${apiUrl}/quizzes`);
    if (response.status !== 200) {
      throw new Error("Failed to fetch quizzes");
    }
    return response.data;
  } catch (error) {
    console.error("Error fetching quizzes:", error);
    throw error;
  }
}

export const createQuiz = async (params: ApiCallParams) => {
  if (!params.body) {
    throw new Error("Request body is required");
  }
  const response = await axios.post(`${apiUrl}/quizzes`, params.body, {
    headers: { "Content-Type": "application/json" },
  });

  return response.data;
};

export const getQuizById = async (params: {
  id?: string | number;
}): Promise<any> => {
  if (!params.id) {
    throw new Error("Quiz ID is required");
  }

  return axios.get(`${apiUrl}/quizzes/${params.id}`).then((res) => res.data);
};

export const deleteQuiz = async (id: string): Promise<void> => {
  await axios.delete(`${apiUrl}/quizzes/${id}`);
};
