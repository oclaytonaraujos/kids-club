# Migração de Cores - Kids Club

## Paleta Atualizada (Baseada na Logo)

### Cores Antigas → Cores Novas (Vibrantes)

| Cor Original | HEX Antigo | HEX Novo | Descrição |
|--------------|-----------|----------|-----------|
| Rosa/Magenta | `#FF3B7F` | `#FF1B8D` | Mais vibrante e próximo ao K da logo |
| Ciano | `#5DD9E8` | `#00D9FF` | Ciano elétrico como o i da logo |
| Laranja | `#FFB84D` | `#FFB84D` | ✅ Mantido (correto) |
| Verde-Limão | `#A8E063` | `#B4E800` | Verde-limão mais vibrante como o S |
| Roxo | `#B565D8` | `#A020F0` | Roxo elétrico como o "club" |

## Gradientes Atualizados

```css
/* Rosa + Roxo */
from-[#FF1B8D] to-[#A020F0]

/* Ciano + Verde-Limão */
from-[#00D9FF] to-[#B4E800]

/* Laranja + Rosa */
from-[#FFB84D] to-[#FF1B8D]

/* Rainbow completo */
from-[#FF1B8D] via-[#00D9FF] via-[#FFB84D] via-[#B4E800] to-[#A020F0]
```

## Arquivos para Atualizar

- [x] `/src/app/components/Header.tsx`
- [ ] `/src/app/components/home/HeroSection.tsx`
- [ ] `/src/app/components/home/AboutSection.tsx`
- [ ] `/src/app/components/home/PlansSection.tsx`
- [ ] `/src/app/components/home/ScheduleSection.tsx`
- [ ] `/src/app/components/home/BlogSection.tsx`
- [ ] `/src/app/components/StudentDashboard.tsx`
- [ ] `/src/app/components/TeacherDashboard.tsx`
- [ ] `/src/app/components/AdminDashboard.tsx`
- [ ] `/src/app/components/LoginPage.tsx`

## Substituição em Massa (Regex)

```bash
# Rosa
#FF3B7F → #FF1B8D

# Ciano
#5DD9E8 → #00D9FF

# Verde-Limão
#A8E063 → #B4E800

# Roxo  
#B565D8 → #A020F0
```
