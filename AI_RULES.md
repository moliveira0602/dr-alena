# Regras de IA para a Aplicação Web Dr. Saúde

Este documento descreve a stack tecnológica e as diretrizes de codificação para o desenvolvimento da aplicação web Dr. Saúde. A adesão a estas regras garante consistência, manutenibilidade e desempenho ideal.

## Visão Geral da Stack Tecnológica

*   **React:** A biblioteca principal para a construção da interface do utilizador.
*   **TypeScript:** Linguagem preferencial para todos os novos componentes e lógica, garantindo segurança de tipos e uma melhor experiência de desenvolvimento.
*   **React Router (react-router-dom):** Utilizado para o roteamento do lado do cliente. Todas as rotas principais da aplicação devem ser definidas em `src/App.tsx`.
*   **Tailwind CSS:** O framework exclusivo para todo o estilo. Utilize classes de utilidade Tailwind para um design responsivo e consistente. Evite ficheiros CSS personalizados para componentes.
*   **shadcn/ui:** Uma coleção de componentes de UI reutilizáveis. Prefira sempre usar os componentes shadcn/ui existentes. Se um componente precisar de personalização além das suas props, crie um novo componente que envolva ou estenda o componente shadcn/ui, em vez de modificar a fonte original.
*   **Radix UI:** A biblioteca de componentes sem estilo na qual o shadcn/ui é construído. Geralmente utilizado indiretamente através do shadcn/ui.
*   **Lucide React (lucide-react):** Para todos os ícones utilizados em toda a aplicação.
*   **Framer Motion (framer-motion):** Para animações e transições declarativas, melhorando a experiência do utilizador.
*   **Date-fns:** Uma biblioteca moderna de utilidades de data JavaScript para toda a manipulação e formatação de datas e horas.
*   **Recharts:** Para criar gráficos e visualizações de dados responsivos.
*   **jsPDF:** Para geração de PDF do lado do cliente, utilizado para funcionalidades como relatórios de exames.
*   **React Signature Canvas (react-signature-canvas):** Para captura de assinaturas digitais.
*   **Toasts:** Utilize o hook `useToast` e o componente `Toaster` de `@/components/ui/toaster` para todas as notificações na aplicação.

## Diretrizes de Codificação

*   **Estrutura de Ficheiros:**
    *   `src/pages/`: Para vistas ou páginas de nível superior.
    *   `src/components/`: Para componentes de UI reutilizáveis.
    *   `src/App.tsx`: Para o layout principal da aplicação e roteamento.
*   **Granularidade dos Componentes:** Crie componentes pequenos e focados (idealmente com menos de 100 linhas de código). Refatore ficheiros maiores em componentes menores e mais gerenciáveis quando necessário.
*   **Responsividade:** Todos os designs devem ser responsivos e adaptar-se graciosamente a diferentes tamanhos de ecrã.
*   **Sem Implementações Parciais:** Todas as alterações de código devem ser totalmente funcionais e completas. Evite placeholders ou comentários `TODO` para funcionalidades.
*   **Tratamento de Erros:** Não implemente blocos `try/catch` a menos que seja especificamente solicitado. Os erros devem propagar-se para tratamento e depuração centralizados.
*   **Simplicidade:** Priorize soluções simples e elegantes. Evite a engenharia excessiva.
*   **Importações:** Certifique-se de que todas as importações estão resolvidas. As importações de primeira parte devem referir-se a ficheiros existentes. As importações de terceiros devem ser listadas em `package.json` e instaladas.