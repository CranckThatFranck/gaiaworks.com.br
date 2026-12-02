import { LegalLayout } from './LegalLayout';
import { GAIA, NDB, MALI_THAI } from '../content/site';

export const PrivacidadePage = () => (
  <LegalLayout
    title="Política de Privacidade"
    intro={`Como a ${GAIA.name} trata os seus dados nos sites, no aplicativo ${NDB.name} e nos produtos em desenvolvimento como o ${MALI_THAI.name}.`}
  >
    <h2>1. Quem somos</h2>
    <p>
      A {GAIA.name} é uma empresa brasileira de software sediada em Palhoça/SC, responsável pelos produtos {NDB.name},
      {' '}{MALI_THAI.name} e pelos sites gaiaworks.com.br, negociodebolso.com e malithai.online. Para fins da Lei Geral de
      Proteção de Dados (Lei nº 13.709/2018 — LGPD), atuamos como controladora dos dados pessoais descritos abaixo.
    </p>

    <h2>2. Quais dados coletamos</h2>
    <h3>2.1 Dados de conta</h3>
    <ul>
      <li>Nome, e-mail e senha (armazenada com hash, nunca em texto puro);</li>
      <li>Dados do negócio informados por você: nome fantasia, CNPJ/CPF, endereço e telefone;</li>
      <li>Quando você entra com o Google, recebemos apenas o identificador da conta, nome e e-mail.</li>
    </ul>
    <h3>2.2 Dados de uso dos produtos</h3>
    <ul>
      <li>Registros de vendas, produtos, clientes, fiados e agenda que você cria dentro do aplicativo;</li>
      <li>Informações técnicas de funcionamento: versão do app, modelo do aparelho, sistema operacional e logs de erro;</li>
      <li>Endereço IP e data/hora de acesso, para segurança e prevenção a fraude.</li>
    </ul>
    <h3>2.3 Dados de navegação no site</h3>
    <p>
      Utilizamos apenas os cookies e o armazenamento local estritamente necessários para manter a sessão e as preferências
      de tema. Não usamos cookies de publicidade de terceiros neste site.
    </p>

    <h2>3. Para que usamos os dados</h2>
    <ul>
      <li>Fornecer e operar os produtos contratados, incluindo sincronização e backup;</li>
      <li>Autenticar o acesso e proteger a sua conta;</li>
      <li>Enviar comunicações operacionais (recuperação de senha, avisos de segurança, cobrança);</li>
      <li>Cumprir obrigações legais, fiscais e regulatórias;</li>
      <li>Melhorar o produto a partir de métricas agregadas e anônimas de uso.</li>
    </ul>

    <h2>4. Bases legais</h2>
    <p>
      Tratamos dados com base na execução de contrato (art. 7º, V), no cumprimento de obrigação legal (art. 7º, II),
      no legítimo interesse para segurança e melhoria do serviço (art. 7º, IX) e, quando necessário, no seu consentimento
      (art. 7º, I), que pode ser revogado a qualquer momento.
    </p>

    <h2>5. Com quem compartilhamos</h2>
    <p>Não vendemos dados pessoais. Compartilhamos apenas com operadores necessários para o serviço funcionar:</p>
    <ul>
      <li>Provedores de infraestrutura em nuvem e banco de dados;</li>
      <li>Serviços de envio de e-mail transacional;</li>
      <li>Processadores de pagamento, quando você contrata um plano pago;</li>
      <li>Autoridades públicas, quando houver requisição legal.</li>
    </ul>
    <p>
      Alguns desses provedores podem processar dados fora do Brasil. Nesses casos, exigimos cláusulas contratuais de
      proteção e transferência internacional compatíveis com a LGPD.
    </p>

    <h2>6. Por quanto tempo guardamos</h2>
    <p>
      Mantemos os dados enquanto a sua conta estiver ativa. Após o encerramento, os dados são eliminados em até 90 dias,
      ressalvados os registros que a lei obriga a guardar (por exemplo, documentos fiscais), que seguem os prazos legais.
    </p>

    <h2>7. Seus direitos</h2>
    <p>Você pode, a qualquer momento, solicitar:</p>
    <ul>
      <li>Confirmação de que tratamos seus dados e acesso a eles;</li>
      <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
      <li>Anonimização, bloqueio ou eliminação de dados desnecessários;</li>
      <li>Portabilidade dos dados a outro fornecedor;</li>
      <li>Informação sobre compartilhamentos realizados;</li>
      <li>Revogação do consentimento.</li>
    </ul>
    <p>
      Basta escrever para {GAIA.contactEmail}. Respondemos em até 15 dias.
    </p>

    <h2>8. Segurança</h2>
    <p>
      Adotamos criptografia em trânsito (TLS), senhas com hash, controle de acesso por perfil, registro de auditoria e
      backups periódicos. Nenhum sistema é imune a incidentes; caso ocorra um incidente relevante, comunicaremos os
      titulares e a ANPD conforme a lei.
    </p>

    <h2>9. Crianças e adolescentes</h2>
    <p>
      Os produtos da {GAIA.name} são destinados a maiores de 18 anos que exerçam atividade profissional. Não coletamos
      intencionalmente dados de menores de idade.
    </p>

    <h2>10. Alterações desta política</h2>
    <p>
      Podemos atualizar este documento para refletir mudanças no produto ou na lei. A data de “última atualização” no
      topo sempre indica a versão vigente; mudanças relevantes serão comunicadas por e-mail ou dentro do aplicativo.
    </p>

    <h2>11. Contato</h2>
    <p>
      Encarregado de dados (DPO): {GAIA.contactEmail}. Endereço: Palhoça/SC, Brasil.
    </p>
  </LegalLayout>
);
