import { Component, OnInit, inject, DestroyRef } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { CommonModule } from "@angular/common";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { OrderService } from "src/app/services/order.service";
import { CartService } from "src/app/services/cart.service";

@Component({
  selector: "app-payment-success",
  imports: [CommonModule, RouterLink],
  template: `
<div class="text-center mt-5">
  <i class="pi pi-check-circle text-success" style="font-size: 4rem;"></i>
  <h2 class="mt-3">Payment Successful!</h2>
  <p>Your order has been confirmed.</p>
  <a routerLink="/orders" class="btn btn-primary">View Orders</a>
</div>
  `,
})
export class PaymentSuccessComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private cartService = inject(CartService);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    const sessionId = this.route.snapshot.queryParamMap.get("session_id");
    if (sessionId) {
      this.orderService.confirmPayment(sessionId).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: () => {
          this.cartService.clearCartSilent().subscribe({
            next: () => this.cartService.refreshCart(),
            error: () => this.cartService.refreshCart(),
          });
        },
        error: () => console.error("Failed to confirm payment"),
      });
    }
  }
}

@Component({
  selector: "app-payment-cancel",
  imports: [CommonModule, RouterLink],
  template: `
<div class="text-center mt-5">
  <i class="pi pi-times-circle text-danger" style="font-size: 4rem;"></i>
  <h2 class="mt-3">Payment Cancelled</h2>
  <p>Your payment was cancelled.</p>
  <a routerLink="/cart" class="btn btn-primary">Back to Cart</a>
</div>
  `,
})
export class PaymentCancelComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private cartService = inject(CartService);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    const orderId = this.route.snapshot.queryParamMap.get("order_id");
    if (orderId) {
      this.orderService.cancelOrder(Number(orderId)).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: () => this.cartService.refreshCart(),
        error: () => console.error("Failed to cancel order"),
      });
    }
  }
}
