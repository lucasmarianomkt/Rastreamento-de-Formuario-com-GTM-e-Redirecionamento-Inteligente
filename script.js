<script>
(function() {
    document.addEventListener('submit', function(e) {
        var form = e.target;

        // Verifica se é o formulário correto pelo ID ou pela classe
        if (form.classList.contains('elementor-form')) {
            
            try {
                // 1. Captura do faturamento (Radio button selecionado)
                var faturamentoEl = form.querySelector('input[name="form_fields[field_5a5b177]"]:checked');
                var faturamento = faturamentoEl ? faturamentoEl.value : "Não informado";

                // 2. Captura dos demais campos (usando NAME para evitar erro de ID com espaços)
                var nome = form.querySelector('[name="form_fields[name]"]').value;
                var email = form.querySelector('[name="form_fields[field_25027c1]"]').value;
                var telefone = form.querySelector('[name="form_fields[whatsapp]"]').value;
                var empresa = form.querySelector('[name="form_fields[message]"]').value;
                var nicho = form.querySelector('[name="form_fields[field_4b94708]"]').value;

                // 3. Define o status
                var status = (faturamento === "R$ 0 - R$ 30 mil") ? 'SQL' : 'MQL';

                // 4. Dispara para o GTM IMEDIATAMENTE
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({
                    'event': 'lead_form_submitted',
                    'gtm_nome': nome,
                    'gtm_email': email,
                    'gtm_telefone': telefone,
                    'gtm_faturamento': faturamento,
                    'gtm_empresa': empresa,
                    'gtm_nicho': nicho,
                    'gtm_status_lead': status
                });

                console.log("Evento GTM disparado: ", status);

                // 5. Lógica de Redirecionamento (Aguardando 2 segundos para o GTM processar)
                var destino = (status === 'SQL') ? 
                    "https://morroalto.co/obrigado/?lead=ate-30k" : 
                    "https://morroalto.co/obrigado/?lead=acima-30k";

                setTimeout(function() {
                    window.location.href = destino;
                }, 2000);

            } catch (err) {
                console.error("Erro na coleta de dados: ", err);
            }
        }
    });
})();
</script>
