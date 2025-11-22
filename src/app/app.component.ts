import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { environment } from '../../environment.prod';


interface Result {
  prompt: string;
  mentioned: string;
  position: number | null;
  answer?: string;
  error?: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  prompt = '';
  brand = '';
  loading = false;

  backendUrl = environment.backendUrl + "/check";

  results: Result[] = [];

  constructor(private http: HttpClient, private snackBar: MatSnackBar) {}

  runCheck() {
    if (!this.prompt || !this.brand) {
      this.snackBar.open("Please fill all fields", "Close", {
        duration: 3000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.loading = true;

    this.http.post<any>(this.backendUrl, {
      prompt: this.prompt,
      brand: this.brand
    }).subscribe({
      next: (res) => {
        this.results = [res];
        this.loading = false;

        if (res.error) {
          this.snackBar.open("Some error occurred — using fallback result", "Close", {
            duration: 3500,
            panelClass: ['error-snackbar']
          });
        }
      },

      error: (err) => {
        this.loading = false;

        this.snackBar.open("Unable to reach server. Please try again.", "Close", {
          duration: 3500,
          panelClass: ['error-snackbar']
        });

        console.error(err);

        this.results = [
          {
            prompt: this.prompt,
            mentioned: "No",
            position: null,
            error: "Server unavailable"
          }
        ];
      }
    });
  }

  downloadCSV() {
    const headers = ["Prompt", "Mentioned", "Position"];
    const rows = this.results.map(r => [
      r.prompt,
      r.mentioned,
      r.position ?? ""
    ]);

    const csv = [headers, ...rows]
      .map(e => e.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "results.csv";
    a.click();
  }
}
