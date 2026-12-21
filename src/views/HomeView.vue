<template>
    <section>
        <img src="/banner.jpg" alt="Antalet sidor i böcker som lästs är lika långt som till Marianergraven"
            class="banner" />
        <h1>Mitt bokintresse</h1>
        <p>Jag valde att skapa en webbtjänst där man kan lägga till böcker man har läst eller vill läsa. Detta då jag
            tycker om att läsa samt att det är ett tacksamt intresse att skapa en samling av.
            Webbplatsen är skapad för att agera front-end för webbtjänsten.</p>
    </section>
</template>

<style scoped>
section {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.banner {
    width: 100%;
    object-fit: cover;
    margin-bottom: 2rem;
}
</style>