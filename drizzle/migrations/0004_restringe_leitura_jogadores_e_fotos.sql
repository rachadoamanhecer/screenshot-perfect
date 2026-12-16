-- jogadores: leitura direta so para o administrador e para a conta dona do cadastro.
drop policy "Leitura publica" on public.jogadores;
drop policy "Leitura autenticada" on public.jogadores;
create policy "Admin ou o proprio jogador le o cadastro" on public.jogadores for select to authenticated
  using (
    (select public.has_role((select auth.uid()), 'admin'))
    or user_id = (select auth.uid())
  );
revoke select on public.jogadores from anon;
revoke select on public.totais_jogadores from anon;
create index if not exists jogadores_user_id_idx on public.jogadores (user_id);

-- fotos: sem leitura geral do deposito; cada conta alcanca so as proprias fotos.
drop policy "Fotos de jogadores visiveis ao publico" on storage.objects;
drop policy "Fotos de jogadores visiveis a quem entrou" on storage.objects;
create policy "Admin ou o dono le fotos de jogadores" on storage.objects for select to authenticated
  using (
    bucket_id = 'fotos-jogadores'
    and (
      (select public.has_role((select auth.uid()), 'admin'))
      or (storage.foldername(name))[1] = (select auth.uid())::text
      or name in (select j.foto_path from public.jogadores j where j.user_id = (select auth.uid()))
    )
  );