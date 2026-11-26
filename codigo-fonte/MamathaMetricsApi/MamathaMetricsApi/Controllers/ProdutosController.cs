using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace MamathaMetricsApi.Controllers;

    //[Authorize(Roles = "Admin")]
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {

        private readonly ProdutosService _produtosService;
        public ProdutosController(ProdutosService produtosService)
        {
            _produtosService = produtosService;
        }
        [Authorize(Roles = "Vendas, Admin, Operacao")]
        [HttpGet]
        public async Task<List<ProdutoDto>> Get() =>
            await _produtosService.GetAsync();
        [Authorize(Roles = "Vendas, Admin, Operacao")]
        [HttpGet("{id:length(24)}")]
        public async Task<ActionResult<ProdutoDto>> Get(string id)
        {
            var produto = await _produtosService.GetAsync(id);
            if (produto == null)
            {
                return NotFound();
            }
            return produto;
        }
        [Authorize(Roles = "Admin, Operacao")]
        [HttpPost]
        public async Task<IActionResult> Post(ProdutoDto newProduto)
        {
            await _produtosService.CreateAsync(newProduto);
            return CreatedAtAction(nameof(Get), new { id = newProduto.Id }, newProduto);
        }
        [Authorize(Roles = "Admin, Operacao")]
        [HttpPut("{id:length(24)}")]
        public async Task<IActionResult> Update(string id, ProdutoDto updatedProduto)
        {
            var produto = await _produtosService.GetAsync(id);
            if (produto == null)
                return NotFound();
            updatedProduto.Id = produto.Id;
            await _produtosService.UpdateAsync(id, updatedProduto);
            return NoContent();
        }
        [Authorize(Roles = "Admin, Operacao")]
        [HttpDelete("{id:length(24)}")]
        public async Task<IActionResult> Delete(string id)
        {
            var produto = await _produtosService.GetAsync(id);
            if (produto == null)
                return NotFound();
            await _produtosService.RemoveAsync(id);
            return NoContent();
        }

    }