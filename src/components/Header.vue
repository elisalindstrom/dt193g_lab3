<template>
    <header>
        <div class="header-container">
            <RouterLink to="/" class="logo">Laboration 3</RouterLink>

            <nav>
                <RouterLink to="/books">Böcker</RouterLink>
                <RouterLink to="/info">Info</RouterLink>
            </nav>
        </div>
    </header>
</template>

<style scoped>
header {
    padding: 1rem 1.5rem;
    background-color: mintcream;
}

.header-container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}

.logo {
    font-size: 18px;
    font-weight: bold;
    text-decoration: none;
}

nav {
    display: flex;
    gap: 1.5rem;
}

a {
    color: black;
}

a.router-link-active {
    font-weight: bold;
}

@media (max-width: 600px) {
    .header-container {
        flex-direction: column;
    }
}
</style>