export class Api{
    #users
    #posts
    #comments

    constructor(){
        this.#posts = this.#getData("https://jsonplaceholder.typicode.com/posts")
        this.#users = this.#getData("https://jsonplaceholder.typicode.com/users")
        this.#comments = this.#getData("https://jsonplaceholder.typicode.com/comments")
    }

    async #getData(URL){
        try {
            const response = await fetch(URL)
            if(!response.ok){
                throw new Error("Erro HTTP: "+response.status)
            }
            const data = await response.json()
            return data
        } catch (error) {
            console.error(error)
            return []
        }
    }

    async getUsers(paginaAtual = 1, limite = 6){
        const [users,posts] = await Promise.all([this.#users,this.#posts])

        const totalItens = users.length
        const totalPaginas = Math.ceil(totalItens/limite) || 1

        const paginaSegura = Math.max(1, Math.min(paginaAtual,totalPaginas))
        const inicio = (paginaSegura - 1) * limite
        const fim = inicio+limite 

        const usersPaginados = users.slice(inicio,fim)
        const data = usersPaginados.map(user =>({
            ...user,
            quantityPosts:posts.filter(post => post.userId == user.id).length
        }))
        return {
            paginaAtual,
            limite,
            totalPaginas,
            data
        }
    }

    async getPosts(paginaAtual = 1, limite = 6){
        const [posts,users,comments] = await Promise.all([this.#posts,this.#users,this.#comments])

        // calc paginação
        const totalItens = posts.length
        const totalPaginas = Math.ceil(totalItens/limite) || 1

        const paginaSegura = Math.max(1, Math.min(paginaAtual, totalPaginas))
        const inicio = (paginaSegura - 1) * limite
        const fim = inicio + limite

        const postsPaginados = posts.slice(inicio,fim)

        const data = {
            quantity:postsPaginados.length,
            posts:postsPaginados.map(post=>({
                userName:users.filter(user=>user.id == post.userId)[0].name,
                ...post,
                quantityComments:comments.filter(comment=>comment.postId == post.id).length
            }))
        }
        return {
            paginaAtual,
            limite,
            totalPaginas,
            data
        }
    }

    async getComments(post_id){
        const comments = await this.#comments
        const data = comments.filter(comment=>comment.postId == post_id)
        return data
    }
}
