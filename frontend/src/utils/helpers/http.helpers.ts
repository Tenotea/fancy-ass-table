import toast from "react-hot-toast";
import { HttpServiceResolverError } from "../../http/http.index";

type SWRFetcherOptions = Partial<{
  emitError: boolean;
}>;

export function SWRFetcher<
  T extends () => Promise<{
    data: Awaited<ReturnType<T>>["data"];
    error: HttpServiceResolverError | null;
  }>
>(httpFunction: T, options?: SWRFetcherOptions) {
  return async () => {
    const { data, error } = await httpFunction();

    if (error) {
      if (options?.emitError) {
        toast.error(error.message);
      }
      throw error;
    }
    return data;
  };
}
