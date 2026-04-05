import { useState } from 'react'
import {
  Box, Typography, Card, Grid, CardContent,
  Chip, TextField, InputAdornment
} from '@mui/material'
import SearchIcon    from '@mui/icons-material/Search'
import InventoryIcon from '@mui/icons-material/Inventory'

const allProducts = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', price: '$99',  stock: 45, status: 'In Stock'     },
  { id: 2, name: 'Running Shoes',       category: 'Footwear',    price: '$120', stock: 12, status: 'Low Stock'    },
  { id: 3, name: 'Coffee Maker',        category: 'Appliances',  price: '$75',  stock: 0,  status: 'Out of Stock' },
  { id: 4, name: 'Yoga Mat',            category: 'Fitness',     price: '$35',  stock: 80, status: 'In Stock'     },
  { id: 5, name: 'Smartwatch',          category: 'Electronics', price: '$199', stock: 20, status: 'In Stock'     },
  { id: 6, name: 'Desk Lamp',           category: 'Furniture',   price: '$45',  stock: 5,  status: 'Low Stock'    },
]

const stockConfig = {
  'In Stock':     'success',
  'Low Stock':    'warning',
  'Out of Stock': 'error',
}

const categoryColors = {
  Electronics: '#4361ee',
  Footwear:    '#7209b7',
  Appliances:  '#f72585',
  Fitness:     '#2e7d32',
  Furniture:   '#e65100',
}

export default function Products() {
  const [search, setSearch] = useState('')

  const filtered = allProducts.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Box>
      <Typography variant="h5" fontWeight={600} mb={3} fontSize={{ xs: 18, sm: 22 }}>
        Products
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography color="text.secondary" fontSize={14}>Showing {filtered.length} products</Typography>
        <TextField
          size="small"
          placeholder="Search products..."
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
      <Grid container spacing={2}>
        {filtered.map((product) => (
          <Grid item xs={12} sm={6} lg={4} key={product.id}>
            <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid #e0e0e0', height: '100%', '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }, transition: 'box-shadow 0.2s' }}>
              <Box sx={{ bgcolor: categoryColors[product.category] || '#4361ee', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <InventoryIcon sx={{ color: 'white', fontSize: 36 }} />
              </Box>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography fontWeight={600} fontSize={15}>{product.name}</Typography>
                  <Chip label={product.status} color={stockConfig[product.status]} size="small" sx={{ fontSize: 10, fontWeight: 600 }} />
                </Box>
                <Typography variant="caption" color="text.secondary">{product.category}</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                  <Typography fontWeight={700} fontSize={18} color="primary">{product.price}</Typography>
                  <Typography variant="caption" color="text.secondary">Stock: {product.stock}</Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}