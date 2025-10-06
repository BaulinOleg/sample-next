import Example from '@/components/ui/example/Example'


export default function AccordionExample() {
  return (
    <Example
      id="accordion"
      title={
        <>
          Компонент <code>&lt;Accordion /&gt;</code>
        </>
      }
      description={
        <>
          Компонент аккордеона с поддержкой различных вариантов оформления через (variant) и
          возможностью задать начальное открытое состояние через defaultOpen. Использует семантические
          теги <code>&lt;details&gt;</code> и <code>&lt;summary&gt;</code>, что повышает доступность и положительно влияет на SEO. Поддерживает два типа
          контента: список ссылок (links) и произвольное содержимое (content). Добавлена поддержка разных иконок через
          свойство iconName. Внешний вид настраивается с помощью CSS-модулей.
        </>
          }
          codePath="/examples/accordion-code.tsx.txt"
          >
          Этот аккордеон сам по себе является наглядным примером <code>&lt;Accordion /&gt;</code>.
          Также он используется в меню компонентов.
    </Example>
  );
}
