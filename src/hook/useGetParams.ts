import { useLocation, useParams } from "react-router-dom";

function useGetParams() {
    const params = useParams();
    console.log(params);
    return params
};

export default useGetParams;

// how to use
// const getParams = useGetParams();
// const myParam = getParams("id");