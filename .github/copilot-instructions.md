# GitHub Copilot Instructions for EXIM Bank Project

## Project Overview
This is a full-stack web application for EXIM Bank (Export-Import Bank of Thailand) built with:
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Zustand
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Database**: PostgreSQL (via Prisma)
- **Authentication**: JWT (Access & Refresh Tokens)

## Project Structure

### Backend (`/backend`)
```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── routes/          # API route definitions
│   ├── middlewares/     # Auth, validation, error handling
│   └── utils/           # JWT, logger utilities
├── prisma/
│   └── schema.prisma    # Database schema
└── logs/                # Winston log files
```

### Frontend (`/frontend`)
```
frontend/
├── app/                 # Next.js 14 App Router
├── components/          # React components
│   ├── home/           # Homepage sections
│   └── layout/         # Header, Footer
├── lib/                # Utilities (axios config)
└── store/              # Zustand state management
```

## Coding Conventions

### TypeScript
- **Always use TypeScript** with strict type checking
- Define interfaces for all data models
- Use `async/await` instead of promises `.then()`
- Avoid `any` type - use proper types or `unknown`

### Backend Patterns
```typescript
// Controller pattern with try-catch and next(error)
export const controllerName = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    // Logic here
    logger.info('Event description', { userId, action: 'name' });
    res.json({ data });
  } catch (error) {
    next(error);
  }
};
```

### Error Handling
- Use `AppError` class for operational errors
- Always pass errors to `next(error)`
- Log all errors with context using Winston logger

### Logging
- Use Winston logger from `utils/logger.ts`
- Log important events: auth, CRUD operations, errors
- Include relevant context: `userId`, `action`, `status`
```typescript
logger.info('Description', { userId, action: 'create' });
logger.warn('Warning', { reason: 'duplicate' });
logger.error('Error', { error: err.message, stack: err.stack });
```

### API Routes
- Prefix: `/api/v1`
- RESTful naming: `/products`, `/articles`, `/applications`
- Use proper HTTP methods: GET, POST, PUT, DELETE
- Protected routes require `authenticate` middleware

### Authentication
- JWT tokens (Access: 15m, Refresh: 7d)
- Middleware: `authenticate` validates access token
- User roles: USER, ADMIN
- Attach user to request: `req.user = { userId, email, role }`

### Database (Prisma)
- Models: User, Company, Product, LoanApplication, Article, Event, etc.
- Relations properly defined
- Use Prisma Client: `await prisma.model.create/findMany/update/delete`
- Always include relevant relations in queries

### Frontend Patterns
```typescript
// Use 'use client' for interactive components
'use client';

// Zustand store pattern
interface StoreState {
  data: Type;
  setData: (data: Type) => void;
}

// API calls with axios
import axios from '@/lib/axios';
const { data } = await axios.get('/api/v1/endpoint');
```

### Component Structure
- Separate components by feature/page in `/components`
- Use Tailwind CSS for styling
- Responsive design: mobile-first approach
- TypeScript props interfaces

## Best Practices

### Security
- Never log sensitive data (passwords, tokens)
- Validate all inputs with express-validator
- Use helmet for security headers
- Rate limiting enabled
- CORS configured for frontend domain

### Performance
- Pagination for list endpoints: `page`, `limit`, `skip`
- Use Prisma `select` to limit returned fields
- Index important database fields

### Code Quality
- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- Meaningful variable names
- Comment complex logic only
- Keep functions small and focused

## Common Patterns

### CRUD Controller Pattern
```typescript
// GET all with pagination
const { page = 1, limit = 10 } = req.query;
const skip = (Number(page) - 1) * Number(limit);
const [items, total] = await Promise.all([
  prisma.model.findMany({ skip, take: Number(limit) }),
  prisma.model.count()
]);

// GET by ID
const item = await prisma.model.findUnique({ where: { id } });
if (!item) throw new AppError('Not found', 404);

// CREATE
const item = await prisma.model.create({ data });
logger.info('Item created', { itemId: item.id });

// UPDATE
const item = await prisma.model.update({ where: { id }, data });
logger.info('Item updated', { itemId: id });

// DELETE
await prisma.model.delete({ where: { id } });
logger.info('Item deleted', { itemId: id });
```

### Protected Route Pattern
```typescript
router.get('/protected', authenticate, controller);
router.post('/admin-only', authenticate, requireRole('ADMIN'), controller);
```

### Validation Pattern
```typescript
import { body, validationResult } from 'express-validator';

export const validateRequest = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
```

## Environment Variables
```env
# Database
DATABASE_URL="postgresql://..."

# JWT
JWT_SECRET="..."
JWT_REFRESH_SECRET="..."

# Server
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=info
```

## Testing Checklist
When implementing features, ensure:
- ✅ TypeScript types are properly defined
- ✅ Error handling with try-catch
- ✅ Logging important events
- ✅ Input validation
- ✅ Authentication middleware (if protected)
- ✅ Proper HTTP status codes
- ✅ Consistent response format: `{ message, data }` or `{ error }`

## Database Models Reference
- **User**: Authentication, profile
- **Company**: Business information
- **Product**: Bank products/services
- **LoanApplication**: Loan requests
- **Article**: News/articles
- **Event**: Bank events
- **Document**: File management
- **ContactInquiry**: Contact form submissions
- **CEOTalk**: CEO messages
- **ExchangeRate**: Currency exchange rates

## API Endpoints Reference
- `/auth` - Login, register, refresh, logout
- `/products` - Bank products
- `/articles` - News articles
- `/applications` - Loan applications
- `/exchange-rates` - Currency rates
- `/ceo-talks` - CEO messages
- `/documents` - Document management
- `/contact` - Contact inquiries
- `/events` - Bank events
- `/admin` - Admin operations

## Notes
- Always maintain logging for audit trails
- Follow RESTful API conventions
- Use Prisma transactions for multi-step operations
- Keep frontend and backend types in sync
- Test authentication flows thoroughly

## EXIM Bank Business Context

### About EXIM Bank Thailand
EXIM Bank (Export-Import Bank of Thailand) is a specialized financial institution established by the Thai government to support and promote Thai exports and international trade. The bank provides financial services and advisory support to help Thai businesses expand into global markets.

### Core Mission
- Support Thai exporters and international traders
- Promote Thai products and services in global markets
- Provide competitive financing solutions
- Foster economic growth through export expansion
- Support government trade policies

### Target Customers
1. **SMEs** - Small and Medium Enterprises looking to export
2. **Established Exporters** - Companies expanding to new markets
3. **Startups** - Innovative businesses with export potential
4. **Large Corporations** - Major exporters needing project financing

### Main Products & Services

#### 1. Trade Finance (สินเชื่อการค้าระหว่างประเทศ)
- **Pre-Shipment Finance** - Working capital before shipping
- **Post-Shipment Finance** - Financing after goods shipped
- **Letter of Credit (L/C)** - Payment guarantee
- **Trust Receipt (T/R)** - Import financing
- **Packing Credit** - Production financing
- **Export Bill Discounting** - Cash flow improvement

#### 2. Project Finance (สินเชื่อโครงการ)
- Infrastructure projects
- Manufacturing expansion
- Technology investments
- Overseas investments

#### 3. Special Programs for SMEs
- **SME Banmai (เริ่มต้นธุรกิจ)** - For startup exporters
- **KM Startup** - Knowledge + Money for innovative startups
- **Green Finance** - Eco-friendly business support
- **Digital Transformation** - Tech adoption support

#### 4. Insurance & Guarantee
- Export credit insurance
- Performance bonds
- Bid bonds
- Advance payment guarantees

### Digital Innovation

#### MY EXIM Platform
- Online loan applications
- Transaction monitoring
- Document submission
- Real-time status tracking
- Self-service account management

#### TERAK System
**Thailand Export Readiness Assessment & Knowledge Management**
- Self-assessment tool for export readiness
- Market analysis and insights
- Best practices database
- Success stories library
- Export cost calculator

### Industry Focus (from CEO Talk case studies)

#### Food & Beverage
- Ice Coco (coconut ice cream)
- BoostBerry (superfruit juice)
- EarlyMe (soy milk)
- Thai Pure (coconut oil)
- Merkery Popcorn
- Pasuda Food (fruits)

#### Health & Herbs
- อัยย์ไทยเนเชอรัล (Thai herbal innovation)
- ชีววิถีเฮิร์บ (community herbs)
- เรนอง ชาชง (herbal tea)
- สุวรรณ ยานวด (pain relief spray)

#### Textiles & Fashion
- PASAYA (sustainable textiles)
- จงสถิตย์ (recycled fabrics)
- PDM Brand (Thai mats)

#### Electronics & Technology
- สมาร์ท ไอดี กรุ๊ป (electronics)
- BKF Aerospace (aircraft parts)
- EC Drone (agricultural drones)

#### Manufacturing & Packaging
- Gracz (eco-friendly packaging)
- B.K. Latex (rubber balloons)
- Sorts Corporation (waste management)

### Content Writing Guidelines

#### Tone & Style
- **Professional yet friendly** - Balance authority with approachability
- **Supportive** - Emphasize how we help businesses succeed
- **Educational** - Provide value through knowledge sharing
- **Action-oriented** - Guide users to next steps
- **Thai-friendly** - Natural Thai language, avoid overly technical jargon

#### Key Messaging
- "เคียงข้างผู้ส่งออกไทย" - Standing beside Thai exporters
- "Export Co-pilot" - Your partner in export journey
- Government-backed reliability
- Competitive rates and flexible terms
- Expert advisory services

#### Product Descriptions Should Include
- Clear benefits for SMEs
- Eligibility criteria
- Required documents
- Application process
- Interest rates (if applicable)
- Success stories/testimonials

### Data & Statistics

#### Exchange Rates
- Real-time currency exchange rates
- Major currencies: USD, EUR, JPY, GBP, SGD, HKD
- Updated multiple times daily
- Available via API and website

#### Export Trends (2026)
- Focus on sustainability and green products
- Digital transformation acceleration
- Regional trade (ASEAN, CLMV)
- E-commerce expansion
- Supply chain resilience

### Application Workflow Pattern

```typescript
// Typical loan application flow
1. Customer Registration
   - Company profile
   - Business information
   - Financial statements
   
2. Product Selection
   - Trade finance / Project finance
   - Loan amount and tenure
   - Purpose and details
   
3. Document Submission
   - Financial documents
   - Export contracts
   - Business licenses
   - Tax documents
   
4. Credit Assessment
   - Financial analysis
   - Risk evaluation
   - Collateral assessment
   
5. Approval & Disbursement
   - Approval notification
   - Contract signing
   - Fund transfer
   
6. Monitoring & Repayment
   - Transaction monitoring
   - Repayment schedule
   - Account management
```

### Business Rules

#### Loan Eligibility
- Thai-registered business
- Export-related activities
- Good credit history
- Viable business plan
- Adequate collateral (case-by-case)

#### Interest Rates
- Competitive rates below market
- Vary by product and risk level
- Special rates for SMEs
- Government-subsidized programs

#### Loan Limits
- SME: Up to 200 million THB
- Large enterprises: Case-by-case
- Working capital: Up to 80% of export value
- Project finance: Up to 70% of project cost

### Contact Information
- **Call Center**: 0 2169 9999
- **Email**: info@exim.go.th
- **Website**: www.exim.go.th
- **LINE Official**: @eximthailand
- **Facebook**: Export-Import Bank of Thailand
- **Office Hours**: Mon-Fri 8:30-16:30

### Important Reminders for Development
- All financial transactions must be logged
- Comply with Bank of Thailand regulations
- Implement proper KYC (Know Your Customer)
- Data encryption for sensitive information
- Regular security audits
- Maintain audit trails for 10 years
- Follow anti-money laundering (AML) guidelines
