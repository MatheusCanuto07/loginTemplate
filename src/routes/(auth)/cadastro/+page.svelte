<script lang="ts">
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<div class="w-full h-screen flex justify-center items-center">
    <div class="card bg-base-100 w-96 shadow-sm">
        <div class="card-body">
            <h2 class="card-title text-2xl">Cadastrar Usuário</h2>
            <div>
                <label for="nome">Digite o nome</label>
                <input name="nome" type="text" placeholder="Type here" class="input" />
            </div>
            <div>
                <label for="email">Digite o email</label>
                <input name="email" type="email" placeholder="Type here" class="input" />
            </div>
            <div>
                <label for="senha">Digite a senha</label>
                <input name="senha" type="password" placeholder="Type here" class="input" />
            </div>
            <div class="card-actions justify-end">
                <button class="btn btn-primary">Fazer cadastro</button>
            </div>
        </div>
    </div>
</div>
