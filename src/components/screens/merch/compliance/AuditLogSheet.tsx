import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'; // Using Dialog for larger view
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { MOCK_AUDIT_LOGS } from './mockData';

interface AuditLogSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuditLogSheet({ isOpen, onClose }: AuditLogSheetProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-[800px] h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Audit Log Summary</DialogTitle>
          <DialogDescription>
             Comprehensive record of all approval events, system checks, and policy overrides.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-4 py-4">
            <div className="relative flex-1">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input placeholder="Search logs..." className="pl-9" />
            </div>
            {/* Filters could go here */}
        </div>

        <div className="flex-1 overflow-auto border rounded-md">
            <Table>
                <TableHeader className="bg-gray-50">
                    <TableRow>
                        <TableHead>Event Type</TableHead>
                        <TableHead>Entity</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Result</TableHead>
                        <TableHead className="text-right">Timestamp</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {MOCK_AUDIT_LOGS.map((log) => (
                        <TableRow key={log.id}>
                            <TableCell>
                                <span className={`text-xs font-medium px-2 py-1 rounded ${
                                    log.eventType === 'Violation' ? 'bg-red-100 text-red-700' :
                                    log.eventType === 'Approval' ? 'bg-green-100 text-green-700' :
                                    'bg-gray-100 text-gray-700'
                                }`}>
                                    {log.eventType}
                                </span>
                            </TableCell>
                            <TableCell className="font-medium">
                                <div>{log.entity}</div>
                                <div className="text-xs text-gray-500">{log.summary}</div>
                            </TableCell>
                            <TableCell>{log.user}</TableCell>
                            <TableCell>
                                 <Badge variant="outline" className={
                                     log.result === 'Pass' ? 'text-green-600 border-green-200' :
                                     log.result === 'Fail' ? 'text-red-600 border-red-200' : ''
                                 }>
                                     {log.result}
                                 </Badge>
                            </TableCell>
                            <TableCell className="text-right text-gray-500 text-xs">
                                {new Date(log.timestamp).toLocaleString()}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
