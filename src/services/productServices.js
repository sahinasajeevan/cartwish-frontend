import apiClient from "../utils/api-client"


const getSuggestionApi = (search)=>{

    return apiClient.get(`/products/suggestions?search=${search}`)
}
export default getSuggestionApi;