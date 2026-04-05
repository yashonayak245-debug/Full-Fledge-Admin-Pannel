import { useState } from 'react'
import {
  Box, Typography, Card, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Chip, TextField,
  InputAdornment, Avatar
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

const allOrders = [
  { id: '#1023', customer: 'Ravi Kumar',  email: 'ravi@gmail.com',  date: 'Apr 1, 2026', status: 'Delivered', amount: '$120' },
  { id: '#1024', customer: 'Priya Singh', email: 'priya@gmail.com', date: 'Apr 2, 2026', status: 'Pending',   amount: '$89'  },
  { id: '#1025', customer: 'Amit Verma',  email: 'amit@gmail.com',  date: 'Apr 3, 2026', status: 'Cancelled', amount: '$340' },
  { id: '#1026', customer: 'Neha Gupta',  email: 'neha@gmail.com',  date: 'Apr 4, 2026', status: 'Delivered', amount: '$210' },
  { id: '#1027', customer: 'Suresh Rao',  email: 'suresh@gmail.com',date: 'Apr 5, 2026', status: 'Pending',   amount: '$175' },
  { id: '#1028', customer: 'Meera Patel', email: 'meera@gmail.com', date: 'Apr 5, 2026', status: 'Delivered', amount: '$95'  },
]

const statusConfig = {
  Delivered: { color: 'success' },
  Pending:   { color: 'warning' },
  Cancelled: { color: 'error'   },
}

export default function Orders() {
  const [search, setSearch] = useState('')

  const filtered = allOrders.filter(o =>
    o.customer.toLowerCase().includes(search.toLowerCase()) ||
    o.id.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} mb={3} fontSize={{ xs: 18, sm: 22 }}>
        Orders
      </Typography>
      <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid #e0e0e0', overflow: 'hidden' }}>
        <Box sx={{ p: { xs: 2, sm: 3 }, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography fontWeight={600}>All Orders ({filtered.length})</Typography>
          <TextField
            size="small"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ width: { xs: '100%', sm: 250 } }}
          />
        </Box>
        <TableContainer>
          <Table>
            <TableHead sx={{ bgcolor: '#fafafa' }}>
              <TableRow>
                {['Order ID', 'Customer', 'Date', 'Status', 'Amount'].map(h => (
                  <TableCell key={h} sx={{ fontWeight: 600, fontSize: 12, color: 'text.secondary', textTransform: 'uppercase' }}>
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((order) => (
                <TableRow key={order.id} sx={{ '&:hover': { bgcolor: '#fafafa' } }}>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600} color="primary">{order.id}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ width: 32, height: 32, fontSize: 13, bgcolor: '#ff6b35' }}>
                        {order.customer.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={500}>{order.customer}</Typography>
                        <Typography variant="caption" color="text.secondary">{order.email}</Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{order.date}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={order.status} color={statusConfig[order.status].color} size="small" sx={{ fontWeight: 600, fontSize: 11 }} />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>{order.amount}</Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  )
}