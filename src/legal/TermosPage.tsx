import { LegalLayout } from './LegalLayout';
import { GAIA, LEGAL } from '../content/site';

export const TermosPage = () => (
  <LegalLayout
    title="Termos de Serviço — Integração com Serviços Google"
    intro="As regras para autorizar a conexão da sua Conta Google ao Serviço Gaia Works."
  >
    <p className="text-sm text-gray-400">
      <strong>Serviço:</strong> {LEGAL.oauthAppName} (Serviço), operado por Gaia Works. ·{' '}
      <strong>Nome no OAuth Consent Screen:</strong> {LEGAL.oauthAppName} ·{' '}
      <strong>Contato:</strong> {LEGAL.oauthContactEmail}
    </p>
    <p className="text-sm text-gray-400">
      <strong>Fornecedor:</strong> {GAIA.legalName} — CNPJ {GAIA.cnpj}
    </p>

    <h2>1. Aceitação</h2>
    <p>
      Ao autorizar a conexão da sua Conta Google ao Serviço, você declara que leu e concorda com estes Termos e com a
      nossa{' '}
      <a href={LEGAL.privacyPath}>Política de Privacidade</a>. Se não concordar, não autorize a conexão.
    </p>

    <h2>2. Elegibilidade</h2>
    <p>
      O Serviço é destinado a pessoas com 18 anos ou mais, com plena capacidade civil, e a contas Google sob sua
      responsabilidade legal. O acesso é restrito a usuários previamente autorizados pela Gaia Works; não há cadastro
      público.
    </p>

    <h2>3. O que o Serviço faz</h2>
    <p>
      O Serviço conecta sua Conta Google a um ambiente de agente de IA para executar as tarefas que você solicitar —
      leitura e redação de e-mails, gestão de agenda, organização de arquivos e edição de documentos. O Serviço atua sob
      demanda: nada é executado sem uma solicitação sua.
    </p>

    <h2>4. Suas responsabilidades</h2>
    <p>
      Manter a segurança da sua Conta Google e dos dispositivos que acessam o Serviço; autorizar apenas as permissões que
      deseja conceder, ciente de que o Serviço só consegue executar o que foi autorizado; revisar as ações sensíveis
      antes de confirmá-las (por exemplo, envio de e-mails e exclusão de arquivos); não usar o Serviço para fins ilícitos,
      para violar direitos de terceiros, para envio de spam ou para contornar controles de segurança do Google.
    </p>

    <h2>5. Permissões, escopos e revogação</h2>
    <p>
      O Serviço solicita apenas os escopos necessários para as tarefas que você pedir: <code>gmail.modify</code>,{' '}
      <code>gmail.send</code>, <code>gmail.labels</code>, <code>drive</code> (restritos), <code>calendar</code>,{' '}
      <code>documents</code>, <code>spreadsheets</code> (sensíveis) e <code>openid</code>, <code>userinfo.email</code>,{' '}
      <code>userinfo.profile</code> (identidade). A finalidade de cada um está descrita na{' '}
      <a href={LEGAL.privacyPath}>Política de Privacidade</a>.
    </p>
    <p>
      Você pode revogar o acesso a qualquer momento em{' '}
      <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
        myaccount.google.com/permissions
      </a>
      . A revogação é imediata e interrompe novos acessos; os tokens OAuth guardados para aquela conta são apagados
      dos nossos servidores. Permissões já utilizadas não podem ser desfeitas retroativamente.
    </p>

    <h2>6. Serviços de terceiros</h2>
    <p>
      O Serviço depende das APIs do Google e de provedores de nuvem e de modelos de IA. O uso das APIs do Google está
      sujeito aos Termos de Serviço do Google e às políticas aplicáveis. Não respondemos por indisponibilidades,
      alterações ou decisões desses terceiros fora do nosso controle.
    </p>

    <h2>7. Isenções e limitações</h2>
    <p>
      O Serviço é fornecido no estado em que se encontra e conforme disponível. Respostas geradas por inteligência
      artificial podem conter erros e devem ser revisadas por você antes de qualquer uso que produza efeitos jurídicos,
      financeiros ou comerciais. Na extensão permitida pela lei, não respondemos por danos indiretos, lucros cessantes ou
      perda de dados decorrentes do uso do Serviço. Nada nestes Termos exclui ou limita responsabilidades que a lei não
      permite excluir ou limitar, nem os direitos obrigatórios do consumidor previstos no Código de Defesa do Consumidor.
    </p>

    <h2>8. Propriedade intelectual</h2>
    <p>
      O Serviço, seus componentes e sua documentação pertencem à Gaia Works ou a seus licenciantes. Você mantém a
      titularidade integral do conteúdo da sua Conta Google.
    </p>

    <h2>9. Suspensão e encerramento</h2>
    <p>
      Podemos suspender ou encerrar o acesso em caso de violação destes Termos, exigência legal ou risco à segurança de
      usuários e do Serviço, com aviso prévio quando razoável.
    </p>

    <h2>10. Alterações</h2>
    <p>
      Podemos atualizar estes Termos para refletir mudanças no Serviço ou na lei, indicando a data de vigência no topo. O
      uso continuado após a atualização implica concordância.
    </p>

    <h2>11. Lei aplicável e foro</h2>
    <p>
      Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca de Palhoça -
      SC, sem prejuízo do foro do domicílio do consumidor quando aplicável.
    </p>

    <h2>12. Contato</h2>
    <p>
      Gaia Works — CNPJ {GAIA.cnpj} · E-mail: {LEGAL.oauthContactEmail}
    </p>
  </LegalLayout>
);
