<!-- src/views/TestShadcn.vue -->
<!-- Halaman test verifikasi shadcn-vue -->

<template>
  <div class="container mx-auto space-y-6 p-8">
    <!-- Judul -->
    <h1 class="text-3xl font-bold text-primary">
      Test shadcn-vue ✓
    </h1>

    <p class="text-muted-foreground">
      Jika judul di atas berwarna biru dan tombol berikut tampil
      dengan benar, maka instalasi shadcn-vue berhasil.
    </p>

    <!-- Test Button -->
    <div class="flex flex-wrap gap-3">
      <Button>
        Default
      </Button>

      <Button variant="secondary">
        Secondary
      </Button>

      <Button variant="outline">
        Outline
      </Button>

      <Button variant="destructive">
        Destructive
      </Button>

      <Button variant="ghost">
        Ghost
      </Button>
    </div>

    <!-- Test Card -->
    <Card class="max-w-sm">
      <CardHeader>
        <CardTitle>
          Card Test
        </CardTitle>

        <CardDescription>
          Komponen Card shadcn-vue berfungsi
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p class="text-sm text-muted-foreground">
          Tailwind CSS dan CSS variables berjalan dengan baik.
        </p>
      </CardContent>
    </Card>

    <!-- Test Badge -->
    <div class="flex flex-wrap gap-2">
      <Badge>
        Default
      </Badge>

      <Badge variant="secondary">
        Secondary
      </Badge>

      <Badge variant="destructive">
        Destructive
      </Badge>

      <Badge variant="outline">
        Outline
      </Badge>
    </div>
  </div>
</template>

<script setup>
import { Button } from '@/components/ui/button'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

import { Badge } from '@/components/ui/badge'
</script>