import { LegalLayout } from './LegalLayout';
import { GAIA, LEGAL } from '../content/site';

export const PrivacidadePage = () => (
  <LegalLayout
    title="Política de Privacidade — Integração com Serviços Google"
    intro="Como o Serviço Gaia Works trata os dados acessados mediante a sua autorização na tela de consentimento do Google."
  >
    <p className="text-sm text-gray-400">
      <strong>Serviço:</strong> {LEGAL.oauthAppName} (Serviço), operado por Gaia Works. ·{' '}
      <strong>Nome no OAuth Consent Screen:</strong> {LEGAL.oauthAppName}
    </p>
    <p className="text-sm text-gray-400">
      <strong>Controlador:</strong> {GAIA.legalName} — CNPJ {GAIA.cnpj} · <strong>Endereço:</strong> {GAIA.address} ·{' '}
      <strong>Contato:</strong> {LEGAL.oauthContactEmail} · <strong>Ponto de contato para dados pessoais:</strong> {GAIA.dataContact}
    </p>

    <h2>1. O que é este serviço</h2>
    <p>
      O Serviço é um assistente de automação e produtividade operado pela Gaia Works que, mediante autorização expressa
      do próprio titular, conecta uma conta Google a um ambiente de agente de IA (OpenClaw) para executar tarefas
      solicitadas pelo usuário — como consultar e redigir e-mails, verificar e criar eventos de agenda, localizar e
      organizar arquivos e editar documentos. O Serviço não é oferecido ao público em geral: o acesso é restrito a
      contas previamente autorizadas pelo responsável pela operação. Não há cadastro aberto, publicidade, nem
      comercialização de dados.
    </p>

    <h2>2. Dados que acessamos</h2>
    <p>
      Mediante consentimento na tela do Google, o Serviço solicita os escopos abaixo. Cada permissão só é usada para
      executar a tarefa que você pedir, dentro da sua própria conta.
    </p>

    <div className="not-prose my-6 overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-sm text-left">
        <thead className="bg-white/[0.04] text-gray-300">
          <tr>
            <th className="px-4 py-3 font-semibold">Serviço Google</th>
            <th className="px-4 py-3 font-semibold">Escopos</th>
            <th className="px-4 py-3 font-semibold">Finalidade</th>
          </tr>
        </thead>
        <tbody>
          {LEGAL.purposes.map((item) => (
            <tr key={item.service} className="border-t border-white/5 align-top">
              <td className="px-4 py-3 text-white whitespace-nowrap">{item.service}</td>
              <td className="px-4 py-3 text-gray-400 font-mono text-xs">{item.scopes}</td>
              <td className="px-4 py-3 text-gray-300">{item.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <p className="text-sm text-gray-400">Classificação dos escopos conforme o Google:</p>
    <ul>
      {LEGAL.scopeGroups.map((group) => (
        <li key={group.level}>
          <strong>{group.level}:</strong>{' '}
          <span className="font-mono text-xs text-gray-300">{group.scopes.join(', ')}</span>
        </li>
      ))}
    </ul>

    <p>Além dos escopos acima, podemos acessar:</p>
    <ul>
      <li>
        <strong>Identidade básica</strong> — identificador da Conta Google (sub), nome, e-mail e URL da foto de perfil
        (escopos <code>openid</code>, <code>email</code>, <code>profile</code>);
      </li>
      <li>
        <strong>Gmail</strong> — cabeçalhos, corpo e anexos das mensagens necessárias para executar a tarefa solicitada,
        além de permissão para redigir, enviar e organizar mensagens quando expressamente pedido;
      </li>
      <li>
        <strong>Google Agenda</strong> — lista de calendários, eventos, horários e participantes, para consulta e criação
        de compromissos;
      </li>
      <li>
        <strong>Google Drive, Docs e Sheets</strong> — arquivos e documentos acessados por solicitação do usuário, para
        leitura, criação e edição.
      </li>
    </ul>
    <p>
      <strong>Tokens de acesso:</strong> armazenamos os tokens OAuth (access e refresh) de forma criptografada, em
      servidores controlados pela Gaia Works, exclusivamente para manter a conexão autorizada funcionando. O usuário pode
      revogá-los a qualquer momento.
    </p>
    <p>
      <strong>Registros técnicos:</strong> endereço IP, data e hora de acesso, versão do serviço e eventos de erro, para
      segurança, diagnóstico e cumprimento de obrigações legais de guarda de registros.
    </p>
    <p>
      Não acessamos contatos, fotos, histórico de localização ou dados de pagamento. Não coletamos dados pessoais
      sensíveis de forma intencional.
    </p>

    <h2>3. Como usamos os dados</h2>
    <p>
      Usamos os dados acessados exclusivamente para executar as ações que o próprio usuário solicita ao Serviço, dentro
      da conta dele. Não utilizamos dados do Google para publicidade, retargeting ou criação de perfis comerciais; venda,
      aluguel ou transferência a corretores de dados; treinamento de modelos de IA; ou qualquer finalidade não
      relacionada à tarefa solicitada.
    </p>

    <h2>4. Uso Limitado (Google API Services User Data Policy)</h2>
    <p>
      O uso e a transferência, pelo Serviço, de informações recebidas das APIs do Google seguem a Política de Dados do
      Usuário dos Serviços de API do Google, incluindo os requisitos de Uso Limitado (Limited Use). Em cumprimento a
      esses requisitos, declaramos que:
    </p>
    <ul>
      <li>
        (i) os dados do Google são usados apenas para fornecer ou melhorar funcionalidades visíveis e voltadas ao
        usuário, relacionadas às tarefas que ele próprio solicita;
      </li>
      <li>
        (ii) não transferimos dados do Google a terceiros, exceto quando necessário para fornecer ou melhorar essas
        funcionalidades, em cumprimento de exigência legal, ou com consentimento específico do usuário;
      </li>
      <li>(iii) não usamos dados do Google para publicidade;</li>
      <li>
        (iv) não permitimos que seres humanos leiam esses dados, exceto quando o usuário der consentimento explícito para
        um caso específico, quando necessário por motivo de segurança, ou para cumprir obrigação legal.
      </li>
    </ul>

    <h2>5. Compartilhamento</h2>
    <p>
      Não vendemos nem alugamos dados. Compartilhamos apenas com: Google LLC (provedor das APIs e da infraestrutura, para
      autenticação e execução das operações solicitadas); provedores de nuvem e de modelos de IA contratados pela Gaia
      Works (operadores, com o conteúdo mínimo necessário à tarefa); e autoridades públicas, conforme a lei. Todos os
      operadores estão vinculados por obrigações contratuais de confidencialidade e segurança.
    </p>

    <h2>6. Segurança</h2>
    <p>
      Adotamos medidas técnicas e administrativas razoáveis, incluindo criptografia em trânsito (HTTPS/TLS), criptografia
      dos tokens de acesso em repouso, validação dos tokens de identidade no servidor antes de qualquer leitura ou
      gravação, e acesso restrito ao ambiente de operação.
    </p>

    <h2>7. Retenção</h2>
    <ul>
      <li><strong>Tokens OAuth:</strong> enquanto a conexão estiver autorizada, apagados após revogação.</li>
      <li>
        <strong>Conteúdo acessado:</strong> não é armazenado de forma persistente; permanece apenas em memória durante a
        execução da tarefa, salvo quando o próprio usuário pedir para criar ou salvar algo na conta dele.
      </li>
      <li>
        <strong>Registros técnicos de acesso:</strong> 6 meses, conforme o art. 15 do Marco Civil da Internet (ou mais,
        por ordem judicial).
      </li>
      <li><strong>Mensagens de atendimento:</strong> até 2 anos após o encerramento.</li>
    </ul>

    <h2>8. Seus direitos e revogação</h2>
    <p>Você pode, a qualquer momento:</p>
    <ul>
      <li>
        revogar o acesso do Serviço à sua Conta Google em{' '}
        <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
          myaccount.google.com/permissions
        </a>
        ;
      </li>
      <li>solicitar acesso, correção, portabilidade ou exclusão dos dados pelo e-mail {LEGAL.oauthContactEmail};</li>
      <li>excluir a conexão e os dados associados pelo mesmo e-mail, com conclusão em até 15 dias corridos.</li>
    </ul>
    <p>
      A revogação do acesso interrompe imediatamente a capacidade do Serviço de ler ou gravar na sua conta Google.
      Ao revogar, os <strong>tokens OAuth (access e refresh) associados àquela conta são apagados</strong> dos nossos
      servidores, e o conteúdo acessado deixa de existir (ele não é armazenado de forma persistente). Para solicitar
      também a exclusão de registros técnicos e de atendimento ligados à sua conta, basta pedir pelo e-mail{' '}
      {LEGAL.oauthContactEmail} — concluímos em até 15 dias corridos. Direitos previstos na LGPD (art. 18) e, quando
      aplicável, no GDPR/UK GDPR permanecem assegurados. Você também pode apresentar reclamação à ANPD (www.gov.br/anpd)
      ou à autoridade de proteção de dados do seu país.
    </p>

    <h2>9. Alterações</h2>
    <p>
      Podemos atualizar esta política para refletir mudanças no Serviço, na lei ou nos fornecedores. A data de vigência
      fica no topo da página. Mudanças relevantes serão comunicadas aos usuários autorizados.
    </p>

    <h2>10. Contato</h2>
    <p>
      Gaia Works — {GAIA.legalName} — CNPJ {GAIA.cnpj} · {GAIA.address} · E-mail: {LEGAL.oauthContactEmail} · Ponto de contato para dados pessoais:{' '}
      {GAIA.dataContact}
    </p>
  </LegalLayout>
);
