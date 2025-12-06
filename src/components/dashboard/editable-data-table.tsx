'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface DataRow {
    id: string;
    key: string;
    value: string;
}

interface EditableDataTableProps {
    data: DataRow[];
    setData: React.Dispatch<React.SetStateAction<DataRow[]>>;
}

export function EditableDataTable({ data, setData }: EditableDataTableProps) {

    const handleUpdate = (id: string, field: 'key' | 'value', value: string) => {
        setData(currentData =>
            currentData.map(row => (row.id === id ? { ...row, [field]: value } : row))
        );
    };

    const handleAddRow = () => {
        const newId = (data.length + 1).toString();
        setData(currentData => [...currentData, { id: newId, key: '', value: '' }]);
    };
    
    const handleRemoveRow = (id: string) => {
        setData(currentData => currentData.filter(row => row.id !== id));
    };

    return (
        <div className="space-y-4">
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Key</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead className="w-[50px] text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {data.map(row => (
                            <TableRow key={row.id}>
                                <TableCell>
                                    <Input
                                        value={row.key}
                                        onChange={(e) => handleUpdate(row.id, 'key', e.target.value)}
                                        className="border-none bg-transparent p-0 focus-visible:ring-0"
                                        placeholder="E.g., 'Library Hours'"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Input
                                        value={row.value}
                                        onChange={(e) => handleUpdate(row.id, 'value', e.target.value)}
                                        className="border-none bg-transparent p-0 focus-visible:ring-0"
                                        placeholder="E.g., '9 AM - 5 PM'"
                                    />
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" onClick={() => handleRemoveRow(row.id)}>
                                        <Trash2 className="h-4 w-4 text-muted-foreground" />
                                        <span className="sr-only">Remove row</span>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <Button variant="outline" onClick={handleAddRow}>Add Row</Button>
        </div>
    );
}
