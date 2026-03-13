const URL = "https://kitek.ktkv.dev/static/posts.json"
const container = document.querySelector("main#feed")
const renderPost = (post) => {
    return `
<div class="card">
            <div class="card__body">
                <div>
                    <div class="card__meta-top">
                        <span class="card__category">${post.category}</span>
                        <span class="card__status">published</span>
                        <span class="card__id">#01</span>
                    </div>
                    <h2 class="card__title">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    </h2>
                    <p class="card__excerpt">
                        Ante taciti nulla sit libero orci sed nam. Sagittis
                        suspendisse gravida ornare iaculis cras nullam varius ac
                        ullamcorper. Nunc euismod hendrerit netus ligula aptent
                        potenti. Aliquam volutpat nibh scelerisque at. Ipsum
                        molestie phasellus euismod sagittis mauris, erat ut.
                        Gravida morbi, sagittis blandit quis ipsum mi mus semper
                        dictum amet himenaeos. Accumsan non congue praesent
                        interdum habitasse turpis orci. Ante curabitur porttitor
                        ullamcorper sagittis sem donec, inceptos cubilia
                        venenatis ac.
                    </p>
                </div>
                <div class="card__footer">
                    <span class="card__byline">
                        Published
                        <span>4 February 2023</span>
                    </span>
                    <div class="card__divider"></div>
                    <span class="card__byline">
                        User
                        <span>#1</span>
                    </span>
                    <div class="card__divider"></div>
                    <a
                        class="card__read-more"
                        href="https://jsonplaceholder.org/posts/lorem-ipsum"
                        target="_blank"
                        rel="noopener">
                        Read
                    </a>
                </div>
            </div>
            <div class="card__image-wrap">
                <img
                    class="card__image"
                    src="https://dummyimage.com/800x430/FFFFFF/lorem-ipsum.png&amp;text=jsonplaceholder.org"
                    alt="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                    loading="lazy" />
            </div>
            <span class="card__slug">lorem-ipsum</span>
        </div>
    `
}

const fetchData = async () => {
    const res = await fetch(URL)
    const data = await res.json()
    const html = data.map(post => renderPost(post))
    container.innerHTML = html.join("")
}

fetchData()
