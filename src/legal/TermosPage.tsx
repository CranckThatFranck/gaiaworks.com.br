import { LegalLayout } from './LegalLayout';
import { GAIA, NDB, MALI_THAI } from '../content/site';

export const TermosPage = () => (
  <LegalLayout
    title="Termos de Uso"
    intro={`As regras para usar o site da ${GAIA.name} e os nossos produtos, incluindo o ${NDB.name} e o ${MALI_THAI.name}.`}
  >
    <h2>1. Aceitação</h2>
    <p>
      Ao criar uma conta ou usar qualquer produto da {GAIA.name}, você concorda com estes Termos e com a nossa Política de
      Privacidade. Se não concordar, não utilize os serviços.
    </p>

    <h2>2. Quem pode usar</h2>
    <p>
      Os serviços são destinados a pessoas físicas maiores de 18 anos, MEIs, autônomos e empresas regularmente
      constituídas. Ao se cadastrar, você declara que as informações fornecidas são verdadeiras e que tem poderes para
      representar o negócio informado.
    </p>

    <h2>3. Descrição dos serviços</h2>
    <ul>
      <li>
        <strong>{NDB.name}:</strong> aplicativo de gestão para pequenos negócios, com PDV offline-first, controle de
        estoque, fiados, cobrança por WhatsApp, PIX, relatórios e recursos de inteligência artificial.
      </li>
      <li>
        <strong>{MALI_THAI.name}:</strong> produto em desenvolvimento, voltado ao aprendizado de tailandês. Funcionalidades,
        preços e data de lançamento podem mudar até a versão comercial.
      </li>
      <li>
        <strong>Site institucional:</strong> conteúdo informativo sobre a empresa e seus produtos.
      </li>
    </ul>

    <h2>4. Conta e segurança</h2>
    <p>
      Você é responsável por manter a confidencialidade da sua senha e por todas as atividades realizadas na sua conta.
      Comunique imediatamente qualquer uso não autorizado para {GAIA.contactEmail}.
    </p>

    <h2>5. Planos, pagamentos e cancelamento</h2>
    <ul>
      <li>O plano gratuito é oferecido com limites de uso descritos no próprio aplicativo;</li>
      <li>Planos pagos são cobrados de forma recorrente (mensal ou anual) pelo meio de pagamento escolhido;</li>
      <li>O cancelamento pode ser feito a qualquer momento e vale a partir do fim do período já pago;</li>
      <li>Não há reembolso proporcional por período não utilizado, salvo quando exigido pelo Código de Defesa do Consumidor;</li>
      <li>Os preços podem ser reajustados com aviso prévio de 30 dias.</li>
    </ul>

    <h2>6. Uso aceitável</h2>
    <p>Você concorda em não:</p>
    <ul>
      <li>Usar os serviços para atividades ilegais, fraudulentas ou que violem direitos de terceiros;</li>
      <li>Tentar acessar áreas restritas, contas de outros usuários ou a infraestrutura do serviço;</li>
      <li>Realizar engenharia reversa, cópia ou revenda não autorizada do software;</li>
      <li>Sobrecarregar os serviços com automações abusivas ou envio de conteúdo malicioso.</li>
    </ul>
    <p>O descumprimento pode levar à suspensão ou encerramento da conta, sem prejuízo das medidas legais cabíveis.</p>

    <h2>7. Seus dados e conteúdo</h2>
    <p>
      Todo o conteúdo que você cadastra (produtos, clientes, vendas, mensagens) pertence a você. Concedemos a nós apenas a
      licença necessária para armazenar, processar e sincronizar esses dados com a finalidade de operar o serviço. Você é
      o controlador dos dados pessoais dos seus clientes e deve tratá-los conforme a LGPD.
    </p>

    <h2>8. Propriedade intelectual</h2>
    <p>
      O software, a marca, o design e os textos da {GAIA.name} são protegidos por direitos autorais e de propriedade
      industrial. Nenhuma disposição destes Termos transfere esses direitos a você.
    </p>

    <h2>9. Disponibilidade e suporte</h2>
    <p>
      Trabalhamos para manter o serviço disponível de forma contínua, mas podemos realizar manutenções programadas ou
      emergenciais. O suporte é prestado por e-mail em {GAIA.contactEmail}, em dias úteis.
    </p>

    <h2>10. Limitação de responsabilidade</h2>
    <p>
      Na máxima extensão permitida pela lei, a {GAIA.name} não responde por lucros cessantes, perda de oportunidade ou
      danos indiretos decorrentes do uso ou da indisponibilidade do serviço. Nada aqui exclui responsabilidades que não
      possam ser limitadas pelo Código de Defesa do Consumidor.
    </p>

    <h2>11. Alterações dos Termos</h2>
    <p>
      Podemos atualizar estes Termos. Mudanças relevantes serão comunicadas com antecedência razoável por e-mail ou dentro
      do aplicativo. O uso continuado após a atualização significa concordância com a nova versão.
    </p>

    <h2>12. Legislação e foro</h2>
    <p>
      Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de Palhoça/SC para resolver
      controvérsias, ressalvado o direito do consumidor de demandar no seu domicílio.
    </p>

    <h2>13. Contato</h2>
    <p>Dúvidas, reclamações ou solicitações: {GAIA.contactEmail}.</p>
  </LegalLayout>
);
