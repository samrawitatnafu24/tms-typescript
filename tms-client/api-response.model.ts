// tms-client/models/api-response.model.ts

// Generic interface for all API responses in the TMS application
export type ApiResponse<T> =
  | { status: "loading" }
  | { status: "success"; data: T; fetchedAt: Date }
  | { status: "error"; message: string; statusCode: number };

// Reusable handler to process and format the different states of an API response
export function renderResponse<T>(
  response: ApiResponse<T>,
  formatter: (data: T) => string,
): string {
  switch (response.status) {
    case "loading":
      return "Loading...";
    case "success":
      // Execute the provided formatter callback with the successfully fetched data
      return formatter(response.data);
    case "error":
      return `Error ${response.statusCode}: ${response.message}`;
    default: {
      // Exhaustive compiler check to ensure all response variants are handled
      const _check: never = response;
      throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
    }
  }
}
