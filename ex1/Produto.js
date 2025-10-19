export default function Produto({ colecao }) {
  return (
    <div>
      <h2>tabela de produtos</h2>
      <table>
        <thread>
          <tr>
            <th>codigo</th>
            <th>preco</th>
          </tr>
        </thread>
        <tbody>
          <tr key={item.cod}>
            <td>{item.cod}</td>
            <td>{item.preco}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
