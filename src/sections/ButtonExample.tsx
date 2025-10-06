import Button from '@/components/ui/button/Button'
import Icon from '@/components/ui/Icon'
import Example from '@/components/ui/example/Example'


export default function ButtonExample() {
  return (
    <Example
      id="button"
      title={
        <>
          Компонент <code>&lt;Button /&gt;</code>
        </>
      }
      description={
        <>
          Универсальный компонент кнопки с поддержкой различных вариантов оформления (<code>variant</code>), размеров
          (<code>size</code>), состояний загрузки, иконок и адаптации под другие HTML-элементы через
          проп <code>as</code> (<code>button</code>, <code>a</code>, <code>div</code>). Позволяет использовать кнопку
          как ссылку или блок, а также настраивать внешний вид с помощью CSS-модулей.
        </>
      }
      codePath="/examples/button-code.tsx.txt"
    >
      {/* Здесь можно показать живой пример компонента */}

      <Button variant="outline" icon={<Icon name="copy" width={24} height={24} />} size="sm">
        Кнопка
      </Button>
    </Example>
  );
}
