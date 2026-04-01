import { ReactNode } from 'react';

interface Column<T> {
    header: string;
    accessor: (item: T) => ReactNode;
    className?: string;
}

interface Props<T> {
    columns: Column<T>[];
    data: T[];
    emptyMessage?: string;
}

export default function GlassTable<T>({ columns, data, emptyMessage = 'No data available.' }: Props<T>) {
    return (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b border-white/10 bg-white/5 text-xs text-white/50 uppercase tracking-wider">
                            {columns.map((col, index) => (
                                <th key={index} className={`px-6 py-4 font-normal ${col.className || ''}`}>
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {data.length > 0 ? (
                            data.map((item, rowIndex) => (
                                <tr key={rowIndex} className="group transition-colors hover:bg-white/5">
                                    {columns.map((col, colIndex) => (
                                        <td key={colIndex} className={`px-6 py-4 text-white/80 ${col.className || ''}`}>
                                            {col.accessor(item)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-12 text-center text-white/30">
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
