import { Body, Controller, Get, Inject, OnModuleInit, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

import {  
    CreateProductResponse, 
    FindOneResponse, 
    PRODUCT_SERVICE_NAME, 
    ProductServiceClient,
} from './product.pb';

import type {
    CreateProductRequest,
} from './product.pb';

import { AuthGuard } from '../auth/auth.guard';

@Controller('product')
export class ProductController implements OnModuleInit {
    private svc: ProductServiceClient;

    @Inject(PRODUCT_SERVICE_NAME)
    private readonly client: ClientGrpc;

    public onModuleInit(): void {
        this.svc = this.client.getService<ProductServiceClient>(PRODUCT_SERVICE_NAME);
    }

    @Post()
    @UseGuards(AuthGuard)
    private async createProduct(@Body() body: CreateProductRequest): Promise<Observable<CreateProductResponse>> {
        return this.svc.createProduct(body);
    }

    @Get(':id')
    @UseGuards(AuthGuard)
    private async findOne(@Param('id', ParseIntPipe) id: number): Promise<Observable<FindOneResponse>> {
        return this.svc.findOne({ id });
    }
    
    
}
