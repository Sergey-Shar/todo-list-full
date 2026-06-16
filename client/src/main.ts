import './styles.css';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('App root element was not found');
}

app.innerHTML = `
  <main class="app-shell">
    <section class="todo-panel" aria-labelledby="app-title">
      <p class="eyebrow">Vanilla TypeScript</p>
      <h1 id="app-title">Todo List</h1>
      <p class="description">
        Project setup is ready. The todo functionality will be built next.
      </p>
    </section>
  </main>
`;
