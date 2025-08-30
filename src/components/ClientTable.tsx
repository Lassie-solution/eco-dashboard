import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Client {
  id: string;
  nome: string;
  cpfCnpj: string;
  tipo: string;
}

const clients: Client[] = [
  { id: "1", nome: "João Silva", cpfCnpj: "123.456.789-00", tipo: "Pessoa Física" },
  { id: "2", nome: "Maria Santos", cpfCnpj: "987.654.321-00", tipo: "Pessoa Física" },
];

export function ClientTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-medium">Clientes</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-muted-foreground">ID</TableHead>
              <TableHead className="text-muted-foreground">Nome</TableHead>
              <TableHead className="text-muted-foreground">CPF/CNPJ</TableHead>
              <TableHead className="text-muted-foreground">Tipo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client) => (
              <TableRow key={client.id}>
                <TableCell className="font-medium">{client.id}</TableCell>
                <TableCell>{client.nome}</TableCell>
                <TableCell>{client.cpfCnpj}</TableCell>
                <TableCell>{client.tipo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}