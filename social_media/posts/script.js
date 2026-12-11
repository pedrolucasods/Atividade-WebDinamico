import {Api} from '../api.js'
document.addEventListener("DOMContentLoaded",async ()=>{
    const btnUserRedirect = document.getElementById("goto-users-page")
    btnUserRedirect.addEventListener("click",()=>{
        window.location.href="/social_media/users/index.html"
    })
    if(navigator.onLine){
        const inputSearch = document.getElementById("search-post")
        const sampleCommentsToggle = document.querySelector(".post .comments")
        const sampleCommentsList = document.getElementById("comments-list")
        if(sampleCommentsToggle && sampleCommentsList){
            sampleCommentsToggle.addEventListener("click", ()=>{
                sampleCommentsList.classList.toggle("escondido")
            })
        }

        inputSearch.addEventListener("input",()=>{
            const fieldSearch = document.getElementById("field_search")
            const valueField = fieldSearch.value
            const textInput = inputSearch.value
            filter_post(valueField,textInput)
        })

        const api = new Api()
        let currentPage = 1
        let limit = Number(document.getElementById("page-limit").value)
        const previousPageButton = document.getElementById("previous-page")
        const nextPageButton = document.getElementById("next-page")

        previousPageButton.addEventListener("click", async ()=>{
            if(currentPage > 1){
                currentPage = await show_posts(currentPage - 1, limit, api)
            }
        })
        nextPageButton.addEventListener("click", async ()=>{
            currentPage = await show_posts(currentPage + 1, limit, api)
        })
        document.getElementById("page-limit").addEventListener("change", async (event)=>{
            limit = Number(event.target.value)
            currentPage = await show_posts(1, limit, api)
        })

        currentPage = await show_posts(currentPage, limit, api)
    }else{
        const emptyDiv = document.getElementById("empty")
        const messageH2 = emptyDiv.querySelector("h2")
        messageH2.textContent = "Você está offline ://"
        emptyDiv.style.display = "flex"
    }
})



async function show_posts(page, limit, api){
    const dataPosts = await api.getPosts(page, limit)
    const listPostsDiv = document.getElementsByClassName('list-posts')[0]
    const previousPageButton = document.getElementById("previous-page")
    const nextPageButton = document.getElementById("next-page")
    const pageInfo = document.getElementById("page-info")

    listPostsDiv.textContent = ""
    previousPageButton.disabled = dataPosts.paginaAtual <= 1
    nextPageButton.disabled = dataPosts.paginaAtual >= dataPosts.totalPaginas
    pageInfo.textContent = `Página ${dataPosts.paginaAtual} de ${dataPosts.totalPaginas} — ${dataPosts.totalPaginas - dataPosts.paginaAtual} páginas restantes`

    const postsArray = dataPosts.data.posts
    if(dataPosts.data.quantity > 0){
        document.getElementById("empty").style.display = "none"
        postsArray.forEach(async (post) => {
            const postDiv = document.createElement("div")
            postDiv.classList.add("post")

            // adiciona o nome dos usuários do post
            const headerPostDiv = document.createElement("div")
            headerPostDiv.classList.add("header-post")

            const divUserName = document.createElement("div")
            divUserName.classList.add("user-name")
            const iconUserName = document.createElement("span")
            iconUserName.classList.add("material-symbols-outlined")
            iconUserName.textContent = "account_circle"
            const h4UserName = document.createElement("h3")
            h4UserName.textContent = post.userName
            divUserName.appendChild(iconUserName)
            divUserName.appendChild(h4UserName)
            headerPostDiv.appendChild(divUserName)

            const pPostId = document.createElement("p")
            pPostId.textContent = "#"+post.id
            pPostId.id = "post-id"
            headerPostDiv.appendChild(pPostId)

            // adiciona informacções do post
            const postInfoDiv = document.createElement("div")
            postInfoDiv.classList.add("post-info")
            const h3TitlePost = document.createElement("h3")
            h3TitlePost.textContent = post.title
            h3TitlePost.id = "title-post"

            const bodyDivPost = document.createElement("div")
            bodyDivPost.classList.add("body-post")

            const pBodyPost = document.createElement("p")
            pBodyPost.textContent = post.body
            bodyDivPost.appendChild(pBodyPost)

            const commentDivPost = document.createElement("div")
            commentDivPost.classList.add("comments")

            const commentIcon = document.createElement("span")
            commentIcon.classList.add("material-symbols-outlined")
            commentIcon.textContent = "chat_bubble"

            const pQuantity = document.createElement("p")
            pQuantity.textContent = post.quantityComments

            commentDivPost.appendChild(commentIcon)
            commentDivPost.appendChild(pQuantity)



            const commentListDiv = document.createElement("div")
            commentListDiv.classList.add("comments-list")
            commentListDiv.classList.add("escondido")
            
            // adiciona todo os elmentos a div info-post
            postInfoDiv.appendChild(h3TitlePost)
            postInfoDiv.appendChild(bodyDivPost)
            postInfoDiv.appendChild(commentDivPost)
            postInfoDiv.appendChild(commentListDiv)

            // adiciona o conteudo na div post principal
            postDiv.appendChild(headerPostDiv)
            postDiv.appendChild(postInfoDiv)

            // adiciona o post na listagem
            listPostsDiv.appendChild(postDiv)

            commentDivPost.addEventListener("click",async () => {
                if(!commentListDiv.classList.contains("escondido")){
                    commentListDiv.classList.add("escondido")
                    return
                }

                commentListDiv.classList.remove("escondido")
                if(commentListDiv.dataset.loaded === "true"){
                    return
                }

                const dataComments = await api.getComments(post.id)
                if(dataComments.length > 0){
                    dataComments.forEach(comment =>{
                        const commentInfoDiv = document.createElement("div")
                        commentInfoDiv.classList.add("comment-info")

                        const commentUserEmail = document.createElement("div")
                        commentUserEmail.classList.add("user-comment-email")

                        const iconUserComment = document.createElement("span")
                        iconUserComment.classList.add("material-symbols-outlined")
                        iconUserComment.textContent = "account_circle"

                        const pUserEmail = document.createElement("p")
                        pUserEmail.textContent = comment.email

                        commentUserEmail.appendChild(iconUserComment)
                        commentUserEmail.appendChild(pUserEmail)
                        commentInfoDiv.appendChild(commentUserEmail)
                        

                        const titleCommentDiv = document.createElement("div")
                        titleCommentDiv.classList.add("title-comment")
                        const pTitleComment = document.createElement("p")
                        pTitleComment.textContent = comment.name
                        titleCommentDiv.appendChild(pTitleComment)
                        commentInfoDiv.appendChild(titleCommentDiv)

                        const bodyCommentDiv = document.createElement("div")
                        bodyCommentDiv.classList.add("body-comment")
                        const pBodyComment = document.createElement("p")
                        pBodyComment.textContent = comment.body
                        bodyCommentDiv.appendChild(pBodyComment)
                        commentInfoDiv.appendChild(bodyCommentDiv)

                        commentListDiv.appendChild(commentInfoDiv)
                    })
                }
                commentListDiv.dataset.loaded = "true"
            })
        })
        const inputSearch = document.getElementById("search-post")
        if(inputSearch.value){
            filter_post(document.getElementById("field_search").value, inputSearch.value)
        }
    }else{
        const emptyDiv = document.getElementById("empty")
        emptyDiv.style.display = "flex"
    }
    return dataPosts.paginaAtual
}

function filter_post(field,text){
    const listPostsDiv = document.getElementsByClassName('list-posts')[0]
    const postsChildrenns = listPostsDiv.children
    console.log(field)
    for(const div_post of postsChildrenns){
        if(field == "id"){
            const headerPost = div_post.querySelector(".header-post")
            const pPostId = headerPost.querySelector("#post-id")
            const textPostId =pPostId.textContent.replace("#")
            if(!textPostId.includes(text)){
                div_post.style.display = "none"
            }else{
                div_post.style.display = "flex"
            }
        }else if(field == "title"){
            const postInfo = div_post.querySelector(".post-info")
            const titlePost = postInfo.querySelector("#title-post")
            const textTitle = titlePost.textContent
            if(!textTitle.toLowerCase().includes(text.toLowerCase())){
                div_post.style.display = "none"
            }else{
                div_post.style.display = "flex"
            }
        }
    }
    const everyDisplayNone = [...postsChildrenns].every(div_post=>getComputedStyle(div_post).display === "none")
    if(everyDisplayNone){
        const emptyDiv = document.getElementById("empty")
        emptyDiv.style.display = "flex"
    }else{
        const emptyDiv = document.getElementById("empty")
        emptyDiv.style.display = "none"
    }
}