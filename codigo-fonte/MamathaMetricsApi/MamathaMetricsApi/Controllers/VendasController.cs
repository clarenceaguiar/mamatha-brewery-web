using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

    //[Authorize(Roles = "Admin")]
    [ApiController]
    [Route("api/[controller]")]
    public class VendasController : ControllerBase
    {

        private readonly VendasService _vendasService;
        public VendasController(VendasService vendasService)
        {
            _vendasService = vendasService;
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpGet]
        public async Task<List<VendaDto>> Get() =>
            await _vendasService.GetAsync();
        [Authorize(Roles = "Vendas, Admin")]   
        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<VendaDto>> Get(string id)
        {
            var venda = await _vendasService.GetAsync(id);
            if (venda == null)
            {
                return NotFound();
            }
            return venda;
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpPost]
        public async Task<IActionResult> Post(VendaDto newVenda)
        {
            if (newVenda.Itens == null || newVenda.Itens.Count == 0)
            {
                return BadRequest("A venda precisa conter pelo menos um item.");
            }

            await _vendasService.CreateAsync(newVenda);

            return CreatedAtAction(nameof(Get), new { id = newVenda.Id }, newVenda);
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpPut("{id:length(24)}")]
        public async Task<IActionResult> Update(string id, VendaDto updatedVenda)
        {
            var venda = await _vendasService.GetAsync(id);
            if (venda == null)
                return NotFound();
            updatedVenda.Id = venda.Id;
            await _vendasService.UpdateAsync(id, updatedVenda);
            return NoContent();
        }
        [Authorize(Roles = "Vendas, Admin")]
        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var venda = await _vendasService.GetAsync(id);
            if (venda == null)
                return NotFound();
            await _vendasService.RemoveAsync(id);
            return NoContent();
        }

    }